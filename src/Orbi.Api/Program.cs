using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Services;

if (args.Contains("--healthcheck", StringComparer.Ordinal))
{
    using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(4) };
    try
    {
        using var response = await client.GetAsync("http://localhost:8080/health");
        Environment.ExitCode = response.IsSuccessStatusCode ? 0 : 1;
    }
    catch (HttpRequestException)
    {
        Environment.ExitCode = 1;
    }
    catch (TaskCanceledException)
    {
        Environment.ExitCode = 1;
    }
    return;
}

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins")
    .GetChildren()
    .Select(setting => setting.Value)
    .OfType<string>()
    .ToArray();
if (allowedOrigins.Length == 0)
    allowedOrigins = ["http://127.0.0.1:5500", "http://localhost:5500"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("OrbiFrontend", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connectionString = builder.Configuration.GetConnectionString("OrbiDatabase")
    ?? throw new InvalidOperationException("ConnectionStrings:OrbiDatabase must be configured outside the application.");

builder.Services.AddDbContext<OrbiDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddScoped<CourseService>();
builder.Services.AddScoped<ProgressService>();

var app = builder.Build();

// Para este MVP, cria as tabelas automaticamente na primeira execução.
// Em produção, substitua por migrations do Entity Framework.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<OrbiDbContext>();
    await db.Database.EnsureCreatedAsync();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("OrbiFrontend");
app.UseHttpsRedirection();
app.MapControllers();
app.MapGet("/health", async (OrbiDbContext db, ILogger<Program> logger) =>
{
    try
    {
        if (!await db.Database.CanConnectAsync())
        {
            logger.LogWarning("Readiness check failed: PostgreSQL is unavailable.");
            return (IResult)Results.Json(new { status = "Unhealthy", database = "Unhealthy" }, statusCode: 503);
        }

        return (IResult)Results.Ok(new { status = "Healthy", database = "Healthy" });
    }
    catch (Exception exception)
    {
        logger.LogError(exception, "Readiness check failed while connecting to PostgreSQL.");
        return (IResult)Results.Json(new { status = "Unhealthy", database = "Unhealthy" }, statusCode: 503);
    }
});

app.Run();

public partial class Program { }
