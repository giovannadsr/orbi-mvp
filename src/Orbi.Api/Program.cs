using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connectionString = builder.Configuration.GetConnectionString("OrbiDatabase")
    ?? "Host=localhost;Port=5432;Database=orbi;Username=orbi;Password=orbi_dev_password";

builder.Services.AddDbContext<OrbiDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddScoped<CourseService>();
builder.Services.AddScoped<ProgressService>();
builder.Services.AddHealthChecks();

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

app.UseHttpsRedirection();
app.MapControllers();
app.MapHealthChecks("/health");

app.Run();

public partial class Program { }
