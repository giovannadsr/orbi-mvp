using Microsoft.EntityFrameworkCore;
using Orbi.Api.Models;

namespace Orbi.Api.Data;

public class OrbiDbContext(DbContextOptions<OrbiDbContext> options) : DbContext(options)
{
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<LearningProgress> Progress => Set<LearningProgress>();
}
