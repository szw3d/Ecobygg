using EcoBygg.Api.Data;
using EcoBygg.Api.Repositories;
using EcoBygg.Api.Services;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);
var frontendOrigin = builder.Configuration["FrontendOrigin"] ?? "http://localhost:3000";
builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite(builder.Configuration.GetConnectionString("EcoBygg") ?? "Data Source=ecobygg.db"));
builder.Services.AddScoped<IProjectRepository, ProjectRepository>();
builder.Services.AddScoped<IEntryRepository, EntryRepository>();
builder.Services.AddScoped<IProjectService, ProjectService>();
builder.Services.AddScoped<IMaterialEntryService, MaterialEntryService>();
builder.Services.AddScoped<IEmissionFactorService, EmissionFactorService>();
builder.Services.AddHttpClient<BoverketEmissionFactorSyncService>(client =>
{
    client.BaseAddress = new Uri("https://api.boverket.se/klimatdatabas/");
    client.Timeout = TimeSpan.FromSeconds(30);
    client.DefaultRequestHeaders.Accept.ParseAdd("application/json");
    client.DefaultRequestHeaders.UserAgent.ParseAdd("EcoBygg/1.0");
});
builder.Services.AddHostedService<EmissionFactorSyncWorker>();
builder.Services.AddControllers().AddJsonOptions(options => options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddCors(options => options.AddDefaultPolicy(policy => policy.WithOrigins(frontendOrigin).AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();
app.MapControllers();
app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.EnsureCreatedAsync();
    var connection = db.Database.GetDbConnection();
    await connection.OpenAsync();
    var hasVerificationColumn = false;
    await using (var command = connection.CreateCommand())
    {
        command.CommandText = "PRAGMA table_info('EmissionFactors')";
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
            if (string.Equals(reader.GetString(1), "IsVerified", StringComparison.OrdinalIgnoreCase)) hasVerificationColumn = true;
    }
    if (!hasVerificationColumn)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = "ALTER TABLE EmissionFactors ADD COLUMN IsVerified INTEGER NOT NULL DEFAULT 0";
        await command.ExecuteNonQueryAsync();
    }
    await connection.CloseAsync();
    var demoOrganization = await db.Organizations.FirstOrDefaultAsync(x => x.Name == "Nordbygg Demo AB");
    if (demoOrganization is not null)
    {
        demoOrganization.Name = "Nordisk Bygg AB";
        await db.SaveChangesAsync();
    }
    if (!await db.Organizations.AnyAsync())
    {
        db.Organizations.Add(new Organization { Name = "Nordisk Bygg AB" });
        await db.SaveChangesAsync();
    }
}
app.Run();
public partial class Program;
