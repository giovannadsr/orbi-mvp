namespace Orbi.Api.Models;

public enum ProgressStatus
{
    NotStarted,
    InProgress,
    Completed
}

public class LearningProgress
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid CourseId { get; set; }
    public ProgressStatus Status { get; set; } = ProgressStatus.NotStarted;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
