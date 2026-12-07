using Microsoft.EntityFrameworkCore;
using Orbi.Api.Data;
using Orbi.Api.Models;

namespace Orbi.Api.Services;

public class ProgressService(OrbiDbContext db)
{
    public Task<List<LearningProgress>> GetAllAsync() =>
        db.Progress.AsNoTracking().OrderByDescending(p => p.UpdatedAt).ToListAsync();

    public async Task<LearningProgress?> UpdateAsync(Guid courseId, ProgressStatus status)
    {
        if (!Enum.IsDefined(status))
            throw new ArgumentOutOfRangeException(nameof(status), "Status de progresso inválido.");

        var courseExists = await db.Courses.AnyAsync(c => c.Id == courseId);
        if (!courseExists) return null;

        var progress = await db.Progress.FirstOrDefaultAsync(p => p.CourseId == courseId);
        if (progress is null)
        {
            progress = new LearningProgress { CourseId = courseId };
            db.Progress.Add(progress);
        }

        progress.Status = status;
        progress.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return progress;
    }
}
