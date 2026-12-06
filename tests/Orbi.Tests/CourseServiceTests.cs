using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Models;
using Orbi.Api.Services;
using Xunit;

namespace Orbi.Tests;

public class CourseServiceTests
{
    private static (OrbiDbContext Db, CourseService Service) CreateService()
    {
        var options = new DbContextOptionsBuilder<OrbiDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        var db = new OrbiDbContext(options);
        return (db, new CourseService(db));
    }

    [Fact]
    public async Task CreateAsync_WithValidCourse_SavesCourse()
    {
        var (db, service) = CreateService();
        var course = await service.CreateAsync(new Course { Title = "C# básico", DurationMinutes = 30 });
        Assert.NotEqual(Guid.Empty, course.Id);
        Assert.Equal(1, await db.Courses.CountAsync());
    }

    [Fact]
    public async Task CreateAsync_WithoutTitle_ThrowsException()
    {
        var (_, service) = CreateService();
        await Assert.ThrowsAsync<ArgumentException>(() =>
            service.CreateAsync(new Course { Title = " ", DurationMinutes = 30 }));
    }

    [Fact]
    public async Task CreateAsync_WithZeroDuration_ThrowsException()
    {
        var (_, service) = CreateService();
        await Assert.ThrowsAsync<ArgumentException>(() =>
            service.CreateAsync(new Course { Title = "C# básico", DurationMinutes = 0 }));
    }

    [Fact]
    public async Task GetByIdAsync_WhenCourseDoesNotExist_ReturnsNull()
    {
        var (_, service) = CreateService();
        Assert.Null(await service.GetByIdAsync(Guid.NewGuid()));
    }

    [Fact]
    public async Task UpdateAsync_WhenCourseExists_ChangesTitle()
    {
        var (db, service) = CreateService();
        var course = await service.CreateAsync(new Course { Title = "HTML", DurationMinutes = 20 });
        var updated = await service.UpdateAsync(course.Id,
            new Course { Title = "HTML e CSS", DurationMinutes = 40 });
        Assert.True(updated);
        Assert.Equal("HTML e CSS", (await db.Courses.FindAsync(course.Id))!.Title);
    }

    [Fact]
    public async Task DeleteAsync_WhenCourseExists_RemovesCourse()
    {
        var (db, service) = CreateService();
        var course = await service.CreateAsync(new Course { Title = "Git", DurationMinutes = 15 });
        Assert.True(await service.DeleteAsync(course.Id));
        Assert.Empty(await db.Courses.ToListAsync());
    }
}
