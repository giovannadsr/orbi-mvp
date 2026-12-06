using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Models;

namespace Orbi.Api.Services;

public class CourseService(OrbiDbContext db)
{
    public Task<List<Course>> GetAllAsync() =>
        db.Courses.AsNoTracking().OrderBy(c => c.Title).ToListAsync();

    public Task<Course?> GetByIdAsync(Guid id) =>
        db.Courses.AsNoTracking().FirstOrDefaultAsync(c => c.Id == id);

    public async Task<Course> CreateAsync(Course course)
    {
        Validate(course);
        db.Courses.Add(course);
        await db.SaveChangesAsync();
        return course;
    }

    public async Task<bool> UpdateAsync(Guid id, Course input)
    {
        var course = await db.Courses.FindAsync(id);
        if (course is null) return false;

        Validate(input);
        course.Title = input.Title.Trim();
        course.Description = input.Description.Trim();
        course.Category = input.Category.Trim();
        course.DurationMinutes = input.DurationMinutes;
        course.IsPublished = input.IsPublished;
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var course = await db.Courses.FindAsync(id);
        if (course is null) return false;
        db.Courses.Remove(course);
        await db.SaveChangesAsync();
        return true;
    }

    private static void Validate(Course course)
    {
        if (string.IsNullOrWhiteSpace(course.Title))
            throw new ArgumentException("O título é obrigatório.");
        if (course.DurationMinutes <= 0)
            throw new ArgumentException("A duração deve ser maior que zero.");
    }
}
