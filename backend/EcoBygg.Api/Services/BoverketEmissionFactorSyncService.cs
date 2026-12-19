using System.Text.Json;
using EcoBygg.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace EcoBygg.Api.Services;

public sealed record EmissionFactorSyncResult(string Version, int Added, int Updated, DateTime SyncedAt);

/// <summary>Imports Boverket's public Swedish climate database (generic A1-A3 factors).</summary>
public sealed class BoverketEmissionFactorSyncService(HttpClient httpClient, IServiceScopeFactory scopeFactory)
{
    private const string SourceName = "Boverket Klimatdatabas";
    private const string LatestVersionPath = "api/Klimat/v2/GetLatestVersion/sv/json";
    private static readonly SemaphoreSlim SyncGate = new(1, 1);

    public async Task<EmissionFactorSyncResult> SyncAsync(CancellationToken cancellationToken)
    {
        await SyncGate.WaitAsync(cancellationToken);
        try { return await SyncCoreAsync(cancellationToken); }
        finally { SyncGate.Release(); }
    }

    private async Task<EmissionFactorSyncResult> SyncCoreAsync(CancellationToken cancellationToken)
    {
        using var versionResponse = await httpClient.GetAsync(LatestVersionPath, cancellationToken);
        versionResponse.EnsureSuccessStatusCode();
        await using var versionStream = await versionResponse.Content.ReadAsStreamAsync(cancellationToken);
        using var versionJson = await JsonDocument.ParseAsync(versionStream, cancellationToken: cancellationToken);
        var version = versionJson.RootElement.GetProperty("Version").GetString();
        if (string.IsNullOrWhiteSpace(version)) throw new InvalidDataException("Boverket returned no climate database version.");

        var encodedVersion = Uri.EscapeDataString(version);
        var resourcePath = $"api/Klimat/v2/GetAllResources/{encodedVersion}/sv/json";
        using var resourceResponse = await httpClient.GetAsync(resourcePath, cancellationToken);
        resourceResponse.EnsureSuccessStatusCode();
        await using var resourceStream = await resourceResponse.Content.ReadAsStreamAsync(cancellationToken);
        using var resourcesJson = await JsonDocument.ParseAsync(resourceStream, cancellationToken: cancellationToken);
        if (!resourcesJson.RootElement.TryGetProperty("Resources", out var resources) || resources.ValueKind != JsonValueKind.Array)
            throw new InvalidDataException("Boverket response did not contain a resource catalogue.");

        var factors = new List<EmissionFactor>();
        foreach (var resource in resources.EnumerateArray())
        {
            var name = GetSwedishName(resource);
            var unit = GetString(resource, "InventoryUnit");
            var resourceId = GetString(resource, "ResourceId");
            if (string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(unit) || string.IsNullOrWhiteSpace(resourceId)) continue;
            if (!resource.TryGetProperty("DataItems", out var dataItems) || dataItems.ValueKind != JsonValueKind.Array) continue;

            decimal? value = null;
            foreach (var item in dataItems.EnumerateArray())
            {
                var propertyCode = GetString(item, "PropertyCode");
                var propertyUnit = GetString(item, "PropertyUnitCode");
                if (propertyCode is not null && !propertyCode.StartsWith("GWP-GHG", StringComparison.OrdinalIgnoreCase)) continue;
                if (propertyUnit is not null && !propertyUnit.StartsWith("kg CO2", StringComparison.OrdinalIgnoreCase)) continue;
                if (!item.TryGetProperty("DataValueItems", out var values) || values.ValueKind != JsonValueKind.Array) continue;
                foreach (var dataValue in values.EnumerateArray())
                {
                    if (!string.Equals(GetString(dataValue, "DataModuleCode"), "A1-A3 Conservative", StringComparison.OrdinalIgnoreCase)) continue;
                    if (dataValue.TryGetProperty("Value", out var rawValue) && rawValue.TryGetDecimal(out var parsedValue) && parsedValue > 0)
                    {
                        value = parsedValue;
                        break;
                    }
                }
                if (value.HasValue) break;
            }
            if (!value.HasValue) continue;

            var reference = $"https://api.boverket.se/klimatdatabas/{resourcePath}#ResourceId={Uri.EscapeDataString(resourceId)}";
            factors.Add(new EmissionFactor
            {
                MaterialName = name,
                Unit = unit,
                KgCO2ePerUnit = value.Value,
                Source = SourceName,
                SourceReference = reference,
                SourceVersion = version,
                IsDemoData = false,
                // Generic database values are official defaults, but are not product-specific EPD values.
                IsVerified = false
            });
        }

        if (factors.Count == 0) throw new InvalidDataException("No compatible A1-A3 emission factors were found in Boverket's response.");

        using var scope = scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        var sourceReferences = factors.Select(x => x.SourceReference!).ToHashSet(StringComparer.Ordinal);
        var existing = await db.EmissionFactors
            .Where(x => x.Source == SourceName && x.SourceVersion == version && x.SourceReference != null && sourceReferences.Contains(x.SourceReference))
            .ToListAsync(cancellationToken);
        var byReference = existing.ToDictionary(x => x.SourceReference!, StringComparer.Ordinal);
        var existingIds = existing.Select(x => x.Id).ToHashSet();
        List<MaterialEntry> linkedEntries = existingIds.Count == 0
            ? []
            : await db.MaterialEntries.Where(x => x.EmissionFactorId.HasValue && existingIds.Contains(x.EmissionFactorId.Value)).ToListAsync(cancellationToken);
        var entriesByFactor = linkedEntries.GroupBy(x => x.EmissionFactorId!.Value).ToDictionary(group => group.Key, group => group.ToList());
        var added = 0;
        var updated = 0;
        foreach (var factor in factors)
        {
            if (byReference.TryGetValue(factor.SourceReference!, out var current))
            {
                current.MaterialName = factor.MaterialName;
                current.Unit = factor.Unit;
                current.KgCO2ePerUnit = factor.KgCO2ePerUnit;
                current.Source = factor.Source;
                current.IsDemoData = false;
                current.IsVerified = false;
                if (entriesByFactor.TryGetValue(current.Id, out var entries)) foreach (var entry in entries)
                    entry.EstimatedCO2e = current.Unit.Equals(entry.Unit, StringComparison.OrdinalIgnoreCase)
                        ? decimal.Round(entry.Quantity * current.KgCO2ePerUnit, 3)
                        : null;
                updated++;
            }
            else
            {
                db.EmissionFactors.Add(factor);
                added++;
            }
        }
        await db.SaveChangesAsync(cancellationToken);
        return new EmissionFactorSyncResult(version, added, updated, DateTime.UtcNow);
    }

    private static string? GetSwedishName(JsonElement resource)
    {
        if (resource.TryGetProperty("Names", out var names) && names.ValueKind == JsonValueKind.Object)
        {
            if (names.TryGetProperty("SV", out var swedish) && swedish.ValueKind == JsonValueKind.String) return swedish.GetString()?.Trim();
            if (names.TryGetProperty("sv", out swedish) && swedish.ValueKind == JsonValueKind.String) return swedish.GetString()?.Trim();
        }
        return GetString(resource, "Name")?.Trim();
    }

    private static string? GetString(JsonElement element, string propertyName)
    {
        if (!element.TryGetProperty(propertyName, out var property)) return null;
        return property.ValueKind switch
        {
            JsonValueKind.String => property.GetString(),
            JsonValueKind.Number => property.GetRawText(),
            _ => null
        };
    }
}

public sealed class EmissionFactorSyncWorker(IServiceScopeFactory scopeFactory, ILogger<EmissionFactorSyncWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(24));
        do
        {
            try
            {
                using var scope = scopeFactory.CreateScope();
                var sync = scope.ServiceProvider.GetRequiredService<BoverketEmissionFactorSyncService>();
                var result = await sync.SyncAsync(stoppingToken);
                logger.LogInformation("Synchronized Boverket climate factors, version {Version}: {Added} added, {Updated} updated.", result.Version, result.Added, result.Updated);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested) { break; }
            catch (Exception exception)
            {
                logger.LogWarning(exception, "Could not synchronize Boverket climate factors. The last stored catalogue remains available.");
            }
        } while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}
