using EcoBygg.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace EcoBygg.Api.Repositories;

public interface IProjectRepository
{
    Task<List<Project>> ListAsync(CancellationToken ct);
    Task<Project?> GetAsync(int id, CancellationToken ct);
    Task AddAsync(Project project, CancellationToken ct);
    Task SaveAsync(CancellationToken ct);
    Task DeleteAsync(Project project, CancellationToken ct);
}
public interface IEntryRepository
{
    Task<List<MaterialEntry>> ListForProjectAsync(int id, EntryType? type, CancellationToken ct);
    Task<MaterialEntry?> GetAsync(int id, CancellationToken ct);
    Task<bool> ProjectExistsAsync(int id, CancellationToken ct);
    Task<EmissionFactor?> GetFactorAsync(int id, CancellationToken ct);
    Task<List<EmissionFactor>> ListFactorsAsync(CancellationToken ct);
    Task AddAsync(MaterialEntry entry, CancellationToken ct);
    Task SaveAsync(CancellationToken ct);
    Task DeleteAsync(MaterialEntry entry, CancellationToken ct);
}
public sealed class ProjectRepository(AppDbContext db) : IProjectRepository
{
    public Task<List<Project>> ListAsync(CancellationToken ct) => db.Projects.Include(x => x.Entries).OrderByDescending(x => x.UpdatedAt).ToListAsync(ct);
    public Task<Project?> GetAsync(int id, CancellationToken ct) => db.Projects.Include(x => x.Entries).ThenInclude(x => x.EmissionFactor).FirstOrDefaultAsync(x => x.Id == id, ct);
    public async Task AddAsync(Project project, CancellationToken ct) => await db.Projects.AddAsync(project, ct);
    public Task SaveAsync(CancellationToken ct) => db.SaveChangesAsync(ct);
    public async Task DeleteAsync(Project project, CancellationToken ct) { db.Projects.Remove(project); await db.SaveChangesAsync(ct); }
}
public sealed class EntryRepository(AppDbContext db) : IEntryRepository
{
    public Task<List<MaterialEntry>> ListForProjectAsync(int id, EntryType? type, CancellationToken ct)
    {
        var query = db.MaterialEntries.Include(x => x.EmissionFactor).Where(x => x.ProjectId == id);
        if (type.HasValue) query = query.Where(x => x.EntryType == type.Value);
        return query.OrderByDescending(x => x.CreatedAt).ToListAsync(ct);
    }
    public Task<MaterialEntry?> GetAsync(int id, CancellationToken ct) => db.MaterialEntries.Include(x => x.EmissionFactor).FirstOrDefaultAsync(x => x.Id == id, ct);
    public Task<bool> ProjectExistsAsync(int id, CancellationToken ct) => db.Projects.AnyAsync(x => x.Id == id, ct);
    public Task<EmissionFactor?> GetFactorAsync(int id, CancellationToken ct) => db.EmissionFactors.FirstOrDefaultAsync(x => x.Id == id, ct);
    public Task<List<EmissionFactor>> ListFactorsAsync(CancellationToken ct) => db.EmissionFactors.OrderBy(x => x.MaterialName).ToListAsync(ct);
    public async Task AddAsync(MaterialEntry entry, CancellationToken ct) => await db.MaterialEntries.AddAsync(entry, ct);
    public Task SaveAsync(CancellationToken ct) => db.SaveChangesAsync(ct);
    public async Task DeleteAsync(MaterialEntry entry, CancellationToken ct) { db.MaterialEntries.Remove(entry); await db.SaveChangesAsync(ct); }
}
