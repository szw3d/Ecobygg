using EcoBygg.Api.Contracts;
using EcoBygg.Api.Data;
using EcoBygg.Api.Repositories;
using EcoBygg.Api.Services;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.Globalization;

namespace EcoBygg.Tests;

public sealed class MaterialEntryServiceTests
{
    [Fact]
    public void Decimal_validation_limits_are_culture_invariant()
    {
        var previousCulture = CultureInfo.CurrentCulture;
        try
        {
            CultureInfo.CurrentCulture = CultureInfo.GetCultureInfo("sv-SE");
            var request = new EmissionFactorRequest { MaterialName = "Betong", Unit = "kg", KgCO2ePerUnit = 0.5m, Source = "Referens" };
            var validationResults = new List<ValidationResult>();
            Assert.True(Validator.TryValidateObject(request, new ValidationContext(request), validationResults, validateAllProperties: true));
        }
        finally { CultureInfo.CurrentCulture = previousCulture; }
    }

    [Fact]
    public async Task Valid_entry_with_matching_factor_calculates_emissions()
    {
        await using var fixture = await Fixture.CreateAsync();
        var result = await fixture.Service.CreateAsync(1, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 10, Unit = "kg", EntryType = EntryType.Material, EmissionFactorId = 1 }, default);
        Assert.True(result.Success);
        Assert.Equal(25m, result.Value!.EstimatedCO2e);
    }

    [Fact]
    public async Task Reuse_without_condition_is_rejected()
    {
        await using var fixture = await Fixture.CreateAsync();
        var result = await fixture.Service.CreateAsync(1, new EntryRequest { MaterialName = "Dörr", Category = "Trä", Quantity = 1, Unit = "st", EntryType = EntryType.Reuse }, default);
        Assert.False(result.Success);
        Assert.Equal("condition", result.Field);
    }

    [Fact]
    public async Task Zero_quantity_is_rejected_by_service()
    {
        await using var fixture = await Fixture.CreateAsync();
        var result = await fixture.Service.CreateAsync(1, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 0, Unit = "kg", EntryType = EntryType.Material }, default);
        Assert.False(result.Success);
        Assert.Equal("quantity", result.Field);
    }

    [Fact]
    public async Task Incompatible_factor_keeps_emissions_null()
    {
        await using var fixture = await Fixture.CreateAsync();
        var result = await fixture.Service.CreateAsync(1, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 1, Unit = "ton", EntryType = EntryType.Material, EmissionFactorId = 1 }, default);
        Assert.True(result.Success);
        Assert.Null(result.Value!.EstimatedCO2e);
    }

    [Fact]
    public async Task Missing_project_is_reported()
    {
        await using var fixture = await Fixture.CreateAsync();
        var result = await fixture.Service.CreateAsync(999, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 1, Unit = "kg", EntryType = EntryType.Material }, default);
        Assert.True(result.NotFound);
    }

    [Fact]
    public async Task Entry_survives_database_context_restart()
    {
        var path = Path.Combine(Path.GetTempPath(), $"ecobygg-{Guid.NewGuid():N}.db");
        try
        {
            var options = new DbContextOptionsBuilder<AppDbContext>().UseSqlite($"Data Source={path}").Options;
            await using (var db = new AppDbContext(options))
            {
                await db.Database.EnsureCreatedAsync();
                db.Organizations.Add(new Organization { Id = 1, Name = "Test AB" });
                db.Projects.Add(new Project { OrganizationId = 1, Name = "Testprojekt", Location = "Uppsala", StartDate = DateTime.UtcNow });
                await db.SaveChangesAsync();
                var service = new MaterialEntryService(new EntryRepository(db));
                var created = await service.CreateAsync(1, new EntryRequest { MaterialName = "Virke", Category = "Trä", Quantity = 12, Unit = "kg", EntryType = EntryType.Material }, default);
                Assert.True(created.Success);
            }
            await using (var reopened = new AppDbContext(options))
                Assert.Equal("Virke", (await reopened.MaterialEntries.SingleAsync()).MaterialName);
        }
        finally { SqliteConnection.ClearAllPools(); if (File.Exists(path)) File.Delete(path); }
    }

    [Fact]
    public async Task Updating_factor_recalculates_linked_entry()
    {
        await using var fixture = await Fixture.CreateAsync();
        var entryService = fixture.Service;
        var created = await entryService.CreateAsync(1, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 10, Unit = "kg", EntryType = EntryType.Material, EmissionFactorId = 1 }, default);
        Assert.Equal(25m, created.Value!.EstimatedCO2e);
        var factorService = new EmissionFactorService(fixture.Db);
        var updated = await factorService.UpdateAsync(1, new EmissionFactorRequest { MaterialName = "Betong", Unit = "kg", KgCO2ePerUnit = 3m, Source = "Uppdaterad källa" }, default);
        Assert.NotNull(updated);
        Assert.Equal(30m, (await fixture.Db.MaterialEntries.SingleAsync()).EstimatedCO2e);
    }

    [Fact]
    public async Task Deleting_factor_clears_linked_calculation()
    {
        await using var fixture = await Fixture.CreateAsync();
        await fixture.Service.CreateAsync(1, new EntryRequest { MaterialName = "Betong", Category = "Betong", Quantity = 10, Unit = "kg", EntryType = EntryType.Material, EmissionFactorId = 1 }, default);
        var deleted = await new EmissionFactorService(fixture.Db).DeleteAsync(1, default);
        var entry = await fixture.Db.MaterialEntries.SingleAsync();
        Assert.True(deleted);
        Assert.Null(entry.EmissionFactorId);
        Assert.Null(entry.EstimatedCO2e);
    }

    private sealed class Fixture : IAsyncDisposable
    {
        private readonly SqliteConnection _connection;
        private readonly AppDbContext _db;
        public MaterialEntryService Service { get; }
        public AppDbContext Db => _db;
        private Fixture(SqliteConnection connection, AppDbContext db) { _connection = connection; _db = db; Service = new MaterialEntryService(new EntryRepository(db)); }
        public static async Task<Fixture> CreateAsync()
        {
            var connection = new SqliteConnection("Data Source=:memory:"); await connection.OpenAsync();
            var options = new DbContextOptionsBuilder<AppDbContext>().UseSqlite(connection).Options;
            var db = new AppDbContext(options); await db.Database.EnsureCreatedAsync();
            db.Organizations.Add(new Organization { Id = 1, Name = "Test AB" });
            db.Projects.Add(new Project { Id = 1, OrganizationId = 1, Name = "Testprojekt", Location = "Uppsala", StartDate = DateTime.UtcNow });
            db.EmissionFactors.Add(new EmissionFactor { Id = 1, MaterialName = "Betong", Unit = "kg", KgCO2ePerUnit = 2.5m, Source = "Testfaktor" });
            await db.SaveChangesAsync(); return new Fixture(connection, db);
        }
        public async ValueTask DisposeAsync() { await _db.DisposeAsync(); await _connection.DisposeAsync(); }
    }
}
