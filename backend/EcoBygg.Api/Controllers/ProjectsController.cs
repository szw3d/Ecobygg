using EcoBygg.Api.Contracts;
using EcoBygg.Api.Data;
using EcoBygg.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EcoBygg.Api.Controllers;

[ApiController, Route("api/projects")]
public sealed class ProjectsController(IProjectService service) : ControllerBase
{
    [HttpGet] public async Task<ActionResult<List<ProjectDto>>> List(CancellationToken ct) => Ok(await service.ListAsync(ct));
    [HttpGet("{id:int}")] public async Task<IActionResult> Get(int id, CancellationToken ct) { var r = await service.GetAsync(id, ct); return r.Success ? Ok(r.Value) : NotFound(new ApiError("not_found", r.Error!)); }
    [HttpPost] public async Task<IActionResult> Create(ProjectRequest request, CancellationToken ct) { var result = await service.CreateAsync(request, ct); return CreatedAtAction(nameof(Get), new { id = result.Id }, result); }
    [HttpPut("{id:int}")] public async Task<IActionResult> Update(int id, ProjectRequest request, CancellationToken ct) { var r = await service.UpdateAsync(id, request, ct); return r.Success ? Ok(r.Value) : NotFound(new ApiError("not_found", r.Error!)); }
    [HttpDelete("{id:int}")] public async Task<IActionResult> Delete(int id, CancellationToken ct) => await service.DeleteAsync(id, ct) ? NoContent() : NotFound(new ApiError("not_found", "Projektet kunde inte hittas."));
}

[ApiController, Route("api")]
public sealed class MaterialEntriesController(IMaterialEntryService service) : ControllerBase
{
    [HttpGet("projects/{projectId:int}/entries")] public async Task<ActionResult<List<EntryDto>>> List(int projectId, [FromQuery] EntryType? type, CancellationToken ct) => Ok(await service.ListAsync(projectId, type, ct));
    [HttpPost("projects/{projectId:int}/entries")] public async Task<IActionResult> Create(int projectId, EntryRequest request, CancellationToken ct)
    {
        var r = await service.CreateAsync(projectId, request, ct);
        if (r.NotFound) return NotFound(new ApiError("not_found", r.Error!));
        if (!r.Success) return BadRequest(new ApiError("validation_error", r.Error!, new Dictionary<string, string[]> { [r.Field ?? "request"] = [r.Error!] }));
        return CreatedAtAction(nameof(Get), new { id = r.Value!.Id }, r.Value);
    }
    [HttpGet("entries/{id:int}")] public async Task<IActionResult> Get(int id, CancellationToken ct) { var r = await service.GetAsync(id, ct); return r.Success ? Ok(r.Value) : NotFound(new ApiError("not_found", r.Error!)); }
    [HttpPut("entries/{id:int}")] public async Task<IActionResult> Update(int id, EntryRequest request, CancellationToken ct)
    {
        var r = await service.UpdateAsync(id, request, ct);
        if (r.NotFound) return NotFound(new ApiError("not_found", r.Error!));
        if (!r.Success) return BadRequest(new ApiError("validation_error", r.Error!, new Dictionary<string, string[]> { [r.Field ?? "request"] = [r.Error!] }));
        return Ok(r.Value);
    }
    [HttpDelete("entries/{id:int}")] public async Task<IActionResult> Delete(int id, CancellationToken ct) => await service.DeleteAsync(id, ct) ? NoContent() : NotFound(new ApiError("not_found", "Materialposten kunde inte hittas."));
    [HttpGet("emission-factors")] public async Task<ActionResult<List<EmissionFactorDto>>> Factors(CancellationToken ct) => Ok(await service.FactorsAsync(ct));
}

[ApiController, Route("api/emission-factors")]
public sealed class EmissionFactorsController(IEmissionFactorService service) : ControllerBase
{
    [HttpPost("sync")]
    public async Task<IActionResult> Sync([FromServices] BoverketEmissionFactorSyncService sync, CancellationToken ct)
    {
        try { return Ok(await sync.SyncAsync(ct)); }
        catch (OperationCanceledException) when (ct.IsCancellationRequested) { throw; }
        catch (Exception)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new ApiError("source_unavailable", "Boverkets klimatdatabas kunde inte hämtas just nu. Sparade utsläppsfaktorer finns kvar."));
        }
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> Get(int id, CancellationToken ct)
    {
        var factor = await service.GetAsync(id, ct);
        return factor is null ? NotFound(new ApiError("not_found", "Utsläppsfaktorn kunde inte hittas.")) : Ok(factor);
    }

    [HttpPost]
    public async Task<IActionResult> Create(EmissionFactorRequest request, CancellationToken ct)
    {
        var factor = await service.CreateAsync(request, ct);
        return Created($"/api/emission-factors/{factor!.Id}", factor);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, EmissionFactorRequest request, CancellationToken ct)
    {
        var factor = await service.UpdateAsync(id, request, ct);
        return factor is null ? NotFound(new ApiError("not_found", "Utsläppsfaktorn kunde inte hittas.")) : Ok(factor);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct) => await service.DeleteAsync(id, ct) ? NoContent() : NotFound(new ApiError("not_found", "Utsläppsfaktorn kunde inte hittas."));
}
