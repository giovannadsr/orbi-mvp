using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Models;
using Orbi.Api.Services;
using Xunit;

namespace Orbi.Tests;

public class ProgressServiceTests
{
    [Fact]
    public async Task UpdateAsync_WithInvalidStatus_ThrowsArgumentOutOfRangeException()
    {
        var options = new DbContextOptionsBuilder<OrbiDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        await using var db = new OrbiDbContext(options);
        var course = new Course { Title = "Git", DurationMinutes = 15 };
        db.Courses.Add(course);
        await db.SaveChangesAsync();
        var service = new ProgressService(db);

        await Assert.ThrowsAsync<ArgumentOutOfRangeException>(() =>
            service.UpdateAsync(course.Id, (ProgressStatus)999));
    }
}
