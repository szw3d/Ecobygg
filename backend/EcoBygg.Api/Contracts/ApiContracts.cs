using System.ComponentModel.DataAnnotations;
using EcoBygg.Api.Data;

namespace EcoBygg.Api.Contracts;

public sealed record ProjectDto(int Id, string Name, string? Description, string Location, DateTime StartDate, ProjectStatus Status, DateTime CreatedAt, DateTime UpdatedAt, int EntryCount, decimal ReusedQuantityKg, decimal WasteQuantityKg, decimal? EstimatedCO2e);
public sealed class ProjectRequest
{
    [Required, StringLength(160, MinimumLength = 2)] public string Name { get; init; } = "";
    [StringLength(2000)] public string? Description { get; init; }
    [Required, StringLength(160, MinimumLength = 2)] public string Location { get; init; } = "";
    public DateTime StartDate { get; init; }
    public ProjectStatus Status { get; init; } = ProjectStatus.Planned;
}
public sealed record EntryDto(int Id, int ProjectId, string MaterialName, string Category, EntryType EntryType, decimal Quantity, string Unit, MaterialCondition? Condition, string? WasteDestination, int? EmissionFactorId, string? EmissionFactorName, string? EmissionFactorSource, decimal? EstimatedCO2e, DateTime CreatedAt, DateTime UpdatedAt);
public sealed class EntryRequest
{
    [Required, StringLength(160, MinimumLength = 2)] public string MaterialName { get; init; } = "";
    [Required, StringLength(80, MinimumLength = 2)] public string Category { get; init; } = "";
    public EntryType EntryType { get; init; }
    [Range(typeof(decimal), "0.001", "999999999", ParseLimitsInInvariantCulture = true)] public decimal Quantity { get; init; }
    [Required, StringLength(16)] public string Unit { get; init; } = "";
    public MaterialCondition? Condition { get; init; }
    public string? WasteDestination { get; init; }
    public int? EmissionFactorId { get; init; }
}
public sealed record ApiError(string Type, string Message, IDictionary<string, string[]>? FieldErrors = null);
public sealed record EmissionFactorDto(int Id, string MaterialName, string Unit, decimal KgCO2ePerUnit, string Source, string? SourceReference, string? SourceVersion, bool IsDemoData, bool IsVerified);
public sealed class EmissionFactorRequest
{
    [Required, StringLength(160, MinimumLength = 2)] public string MaterialName { get; init; } = "";
    [Required, StringLength(16, MinimumLength = 1)] public string Unit { get; init; } = "";
    [Range(typeof(decimal), "0.000001", "999999999", ParseLimitsInInvariantCulture = true)] public decimal KgCO2ePerUnit { get; init; }
    [Required, StringLength(200, MinimumLength = 2)] public string Source { get; init; } = "";
    [StringLength(1000)] public string? SourceReference { get; init; }
    [StringLength(100)] public string? SourceVersion { get; init; }
}
