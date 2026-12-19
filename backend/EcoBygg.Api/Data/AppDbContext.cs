using Microsoft.EntityFrameworkCore;

namespace EcoBygg.Api.Data;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Organization> Organizations => Set<Organization>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<MaterialEntry> MaterialEntries => Set<MaterialEntry>();
    public DbSet<EmissionFactor> EmissionFactors => Set<EmissionFactor>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Organization>().Property(x => x.Name).HasMaxLength(160).IsRequired();
        modelBuilder.Entity<Project>().Property(x => x.Name).HasMaxLength(160).IsRequired();
        modelBuilder.Entity<Project>().Property(x => x.Location).HasMaxLength(160).IsRequired();
        modelBuilder.Entity<Project>().HasOne(x => x.Organization).WithMany(x => x.Projects).HasForeignKey(x => x.OrganizationId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Project>().HasIndex(x => x.OrganizationId);
        modelBuilder.Entity<MaterialEntry>().Property(x => x.Quantity).HasPrecision(18, 3);
        modelBuilder.Entity<MaterialEntry>().Property(x => x.EstimatedCO2e).HasPrecision(18, 3);
        modelBuilder.Entity<MaterialEntry>().Property(x => x.MaterialName).HasMaxLength(160).IsRequired();
        modelBuilder.Entity<MaterialEntry>().Property(x => x.Category).HasMaxLength(80).IsRequired();
        modelBuilder.Entity<MaterialEntry>().Property(x => x.Unit).HasMaxLength(16).IsRequired();
        modelBuilder.Entity<MaterialEntry>().HasIndex(x => new { x.ProjectId, x.EntryType });
        modelBuilder.Entity<MaterialEntry>().HasOne(x => x.Project).WithMany(x => x.Entries).HasForeignKey(x => x.ProjectId).OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<MaterialEntry>().HasOne(x => x.EmissionFactor).WithMany(x => x.Entries).HasForeignKey(x => x.EmissionFactorId).OnDelete(DeleteBehavior.SetNull);
        modelBuilder.Entity<EmissionFactor>().Property(x => x.KgCO2ePerUnit).HasPrecision(18, 6);
        modelBuilder.Entity<EmissionFactor>().Property(x => x.MaterialName).HasMaxLength(160).IsRequired();
        modelBuilder.Entity<EmissionFactor>().Property(x => x.Unit).HasMaxLength(16).IsRequired();
        modelBuilder.Entity<EmissionFactor>().Property(x => x.Source).HasMaxLength(200).IsRequired();
    }
}
