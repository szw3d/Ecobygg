namespace EcoBygg.Api.Data;

public enum ProjectStatus { Planned, InProgress, Completed }
public enum EntryType { Material, Reuse, Waste }
public enum MaterialCondition { Good, NeedsRepair, Unusable }

public sealed class Organization
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public string? OrganizationNumber { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<Project> Projects { get; set; } = [];
}

public sealed class Project
{
    public int Id { get; set; }
    public int OrganizationId { get; set; }
    public required string Name { get; set; }
    public string? Description { get; set; }
    public required string Location { get; set; }
    public DateTime StartDate { get; set; }
    public ProjectStatus Status { get; set; } = ProjectStatus.Planned;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public Organization? Organization { get; set; }
    public List<MaterialEntry> Entries { get; set; } = [];
}

public sealed class MaterialEntry
{
    public int Id { get; set; }
    public int ProjectId { get; set; }
    public int? EmissionFactorId { get; set; }
    public required string MaterialName { get; set; }
    public required string Category { get; set; }
    public EntryType EntryType { get; set; }
    public decimal Quantity { get; set; }
    public required string Unit { get; set; }
    public MaterialCondition? Condition { get; set; }
    public string? WasteDestination { get; set; }
    public decimal? EstimatedCO2e { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public Project? Project { get; set; }
    public EmissionFactor? EmissionFactor { get; set; }
}

public sealed class EmissionFactor
{
    public int Id { get; set; }
    public required string MaterialName { get; set; }
    public required string Unit { get; set; }
    public decimal KgCO2ePerUnit { get; set; }
    public required string Source { get; set; }
    public string? SourceReference { get; set; }
    public string? SourceVersion { get; set; }
    public bool IsDemoData { get; set; }
    public bool IsVerified { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<MaterialEntry> Entries { get; set; } = [];
}
