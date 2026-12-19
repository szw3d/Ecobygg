using EcoBygg.Api.Contracts;
using EcoBygg.Api.Data;
using EcoBygg.Api.Repositories;
using Microsoft.EntityFrameworkCore;

namespace EcoBygg.Api.Services;

public sealed record ServiceResult<T>(T? Value, string? Error = null, string? Field = null, bool NotFound = false)
{
    public bool Success => Error is null;
    public static ServiceResult<T> Ok(T value) => new(value);
    public static ServiceResult<T> Fail(string message, string? field = null) => new(default, message, field);
    public static ServiceResult<T> Missing() => new(default, "Posten kunde inte hittas.", null, true);
}
public interface IProjectService
{
    Task<List<ProjectDto>> ListAsync(CancellationToken ct);
    Task<ServiceResult<ProjectDto>> GetAsync(int id, CancellationToken ct);
    Task<ProjectDto> CreateAsync(ProjectRequest request, CancellationToken ct);
    Task<ServiceResult<ProjectDto>> UpdateAsync(int id, ProjectRequest request, CancellationToken ct);
    Task<bool> DeleteAsync(int id, CancellationToken ct);
}
public interface IMaterialEntryService
{
    Task<List<EntryDto>> ListAsync(int projectId, EntryType? type, CancellationToken ct);
    Task<ServiceResult<EntryDto>> GetAsync(int id, CancellationToken ct);
    Task<ServiceResult<EntryDto>> CreateAsync(int projectId, EntryRequest request, CancellationToken ct);
    Task<ServiceResult<EntryDto>> UpdateAsync(int id, EntryRequest request, CancellationToken ct);
    Task<bool> DeleteAsync(int id, CancellationToken ct);
    Task<List<EmissionFactorDto>> FactorsAsync(CancellationToken ct);
}
public sealed class ProjectService(IProjectRepository repository) : IProjectService
{
    public async Task<List<ProjectDto>> ListAsync(CancellationToken ct) => (await repository.ListAsync(ct)).Select(Map).ToList();
    public async Task<ServiceResult<ProjectDto>> GetAsync(int id, CancellationToken ct) { var p = await repository.GetAsync(id, ct); return p is null ? ServiceResult<ProjectDto>.Missing() : ServiceResult<ProjectDto>.Ok(Map(p)); }
    public async Task<ProjectDto> CreateAsync(ProjectRequest request, CancellationToken ct)
    {
        var entity = new Project { OrganizationId = 1, Name = request.Name.Trim(), Description = request.Description?.Trim(), Location = request.Location.Trim(), StartDate = request.StartDate, Status = request.Status };
        await repository.AddAsync(entity, ct); await repository.SaveAsync(ct); return Map(entity);
    }
    public async Task<ServiceResult<ProjectDto>> UpdateAsync(int id, ProjectRequest request, CancellationToken ct)
    {
        var p = await repository.GetAsync(id, ct); if (p is null) return ServiceResult<ProjectDto>.Missing();
        p.Name = request.Name.Trim(); p.Description = request.Description?.Trim(); p.Location = request.Location.Trim(); p.StartDate = request.StartDate; p.Status = request.Status; p.UpdatedAt = DateTime.UtcNow;
        await repository.SaveAsync(ct); return ServiceResult<ProjectDto>.Ok(Map(p));
    }
    public async Task<bool> DeleteAsync(int id, CancellationToken ct) { var p = await repository.GetAsync(id, ct); if (p is null) return false; await repository.DeleteAsync(p, ct); return true; }
    private static ProjectDto Map(Project p) => new(p.Id, p.Name, p.Description, p.Location, p.StartDate, p.Status, p.CreatedAt, p.UpdatedAt, p.Entries.Count,
        p.Entries.Where(x => x.EntryType == EntryType.Reuse && x.Unit == "kg").Sum(x => x.Quantity), p.Entries.Where(x => x.EntryType == EntryType.Waste && x.Unit == "kg").Sum(x => x.Quantity),
        p.Entries.Any(x => x.EstimatedCO2e.HasValue) ? p.Entries.Sum(x => x.EstimatedCO2e ?? 0) : null);
}
public sealed class MaterialEntryService(IEntryRepository repository) : IMaterialEntryService
{
    public async Task<List<EntryDto>> ListAsync(int id, EntryType? type, CancellationToken ct) => (await repository.ListForProjectAsync(id, type, ct)).Select(Map).ToList();
    public async Task<ServiceResult<EntryDto>> GetAsync(int id, CancellationToken ct) { var e = await repository.GetAsync(id, ct); return e is null ? ServiceResult<EntryDto>.Missing() : ServiceResult<EntryDto>.Ok(Map(e)); }
    public async Task<ServiceResult<EntryDto>> CreateAsync(int projectId, EntryRequest request, CancellationToken ct)
    {
        if (!await repository.ProjectExistsAsync(projectId, ct)) return ServiceResult<EntryDto>.Missing();
        var error = await ValidateAsync(request, ct); if (error is not null) return ServiceResult<EntryDto>.Fail(error.Value.Message, error.Value.Field);
        var factor = request.EmissionFactorId.HasValue ? await repository.GetFactorAsync(request.EmissionFactorId.Value, ct) : null;
        var e = new MaterialEntry { ProjectId = projectId, MaterialName = request.MaterialName.Trim(), Category = request.Category.Trim(), EntryType = request.EntryType, Quantity = request.Quantity,
            Unit = request.Unit.Trim(), Condition = request.Condition, WasteDestination = request.EntryType == EntryType.Waste ? (string.IsNullOrWhiteSpace(request.WasteDestination) ? "Ej angivet" : request.WasteDestination.Trim()) : null,
            EmissionFactorId = factor?.Id, EstimatedCO2e = factor is not null && factor.Unit.Equals(request.Unit.Trim(), StringComparison.OrdinalIgnoreCase) ? decimal.Round(request.Quantity * factor.KgCO2ePerUnit, 3) : null };
        await repository.AddAsync(e, ct); await repository.SaveAsync(ct); e.EmissionFactor = factor; return ServiceResult<EntryDto>.Ok(Map(e));
    }
    public async Task<ServiceResult<EntryDto>> UpdateAsync(int id, EntryRequest request, CancellationToken ct)
    {
        var e = await repository.GetAsync(id, ct); if (e is null) return ServiceResult<EntryDto>.Missing();
        var error = await ValidateAsync(request, ct); if (error is not null) return ServiceResult<EntryDto>.Fail(error.Value.Message, error.Value.Field);
        var factor = request.EmissionFactorId.HasValue ? await repository.GetFactorAsync(request.EmissionFactorId.Value, ct) : null;
        e.MaterialName = request.MaterialName.Trim(); e.Category = request.Category.Trim(); e.EntryType = request.EntryType; e.Quantity = request.Quantity; e.Unit = request.Unit.Trim(); e.Condition = request.Condition;
        e.WasteDestination = request.EntryType == EntryType.Waste ? (string.IsNullOrWhiteSpace(request.WasteDestination) ? "Ej angivet" : request.WasteDestination.Trim()) : null;
        e.EmissionFactorId = factor?.Id; e.EmissionFactor = factor; e.EstimatedCO2e = factor is not null && factor.Unit.Equals(e.Unit, StringComparison.OrdinalIgnoreCase) ? decimal.Round(e.Quantity * factor.KgCO2ePerUnit, 3) : null; e.UpdatedAt = DateTime.UtcNow;
        await repository.SaveAsync(ct); return ServiceResult<EntryDto>.Ok(Map(e));
    }
    public async Task<bool> DeleteAsync(int id, CancellationToken ct) { var e = await repository.GetAsync(id, ct); if (e is null) return false; await repository.DeleteAsync(e, ct); return true; }
    public async Task<List<EmissionFactorDto>> FactorsAsync(CancellationToken ct)
    {
        var factors = await repository.ListFactorsAsync(ct);
        var latestVersion = factors
            .Where(x => x.Source == "Boverket Klimatdatabas")
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => x.SourceVersion)
            .FirstOrDefault();
        return factors
            .Where(x => x.Source == "Boverket Klimatdatabas" && x.SourceVersion == latestVersion)
            .Select(x => new EmissionFactorDto(x.Id, x.MaterialName, x.Unit, x.KgCO2ePerUnit, x.Source, x.SourceReference, x.SourceVersion, x.IsDemoData, x.IsVerified))
            .ToList();
    }
    private async Task<(string Message, string Field)?> ValidateAsync(EntryRequest request, CancellationToken ct)
    {
        if (request.Quantity <= 0) return ("Mängden måste vara större än noll.", "quantity");
        if (request.EntryType == EntryType.Reuse && request.Condition is null) return ("Ange skicket för återbrukat material.", "condition");
        if (request.EntryType != EntryType.Reuse && request.Condition is not null) return ("Skick kan bara anges för återbruk.", "condition");
        if (request.EmissionFactorId is int id && await repository.GetFactorAsync(id, ct) is null) return ("Den valda utsläppsfaktorn finns inte.", "emissionFactorId");
        return null;
    }
    private static EntryDto Map(MaterialEntry e) => new(e.Id, e.ProjectId, e.MaterialName, e.Category, e.EntryType, e.Quantity, e.Unit, e.Condition, e.WasteDestination, e.EmissionFactorId, e.EmissionFactor?.MaterialName, e.EmissionFactor?.Source, e.EstimatedCO2e, e.CreatedAt, e.UpdatedAt);
}

public interface IEmissionFactorService
{
    Task<EmissionFactorDto?> GetAsync(int id, CancellationToken ct);
    Task<EmissionFactorDto?> CreateAsync(EmissionFactorRequest request, CancellationToken ct);
    Task<EmissionFactorDto?> UpdateAsync(int id, EmissionFactorRequest request, CancellationToken ct);
    Task<bool> DeleteAsync(int id, CancellationToken ct);
}

public sealed class EmissionFactorService(AppDbContext db) : IEmissionFactorService
{
    public async Task<EmissionFactorDto?> GetAsync(int id, CancellationToken ct)
    {
        var factor = await db.EmissionFactors.FirstOrDefaultAsync(x => x.Id == id, ct);
        return factor is null ? null : Map(factor);
    }

    public async Task<EmissionFactorDto?> CreateAsync(EmissionFactorRequest request, CancellationToken ct)
    {
        var factor = new EmissionFactor { MaterialName = request.MaterialName.Trim(), Unit = request.Unit.Trim(), KgCO2ePerUnit = request.KgCO2ePerUnit, Source = request.Source.Trim(), SourceReference = request.SourceReference?.Trim(), SourceVersion = request.SourceVersion?.Trim(), IsDemoData = false, IsVerified = false };
        db.EmissionFactors.Add(factor); await db.SaveChangesAsync(ct); return Map(factor);
    }

    public async Task<EmissionFactorDto?> UpdateAsync(int id, EmissionFactorRequest request, CancellationToken ct)
    {
        var factor = await db.EmissionFactors.Include(x => x.Entries).FirstOrDefaultAsync(x => x.Id == id, ct);
        if (factor is null) return null;
        factor.MaterialName = request.MaterialName.Trim(); factor.Unit = request.Unit.Trim(); factor.KgCO2ePerUnit = request.KgCO2ePerUnit; factor.Source = request.Source.Trim(); factor.SourceReference = request.SourceReference?.Trim(); factor.SourceVersion = request.SourceVersion?.Trim(); factor.IsVerified = false;
        foreach (var entry in factor.Entries) entry.EstimatedCO2e = factor.Unit.Equals(entry.Unit, StringComparison.OrdinalIgnoreCase) ? decimal.Round(entry.Quantity * factor.KgCO2ePerUnit, 3) : null;
        await db.SaveChangesAsync(ct); return Map(factor);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct)
    {
        var factor = await db.EmissionFactors.Include(x => x.Entries).FirstOrDefaultAsync(x => x.Id == id, ct);
        if (factor is null) return false;
        foreach (var entry in factor.Entries) { entry.EmissionFactorId = null; entry.EmissionFactor = null; entry.EstimatedCO2e = null; }
        db.EmissionFactors.Remove(factor); await db.SaveChangesAsync(ct); return true;
    }

    private static EmissionFactorDto Map(EmissionFactor factor) => new(factor.Id, factor.MaterialName, factor.Unit, factor.KgCO2ePerUnit, factor.Source, factor.SourceReference, factor.SourceVersion, factor.IsDemoData, factor.IsVerified);
}
