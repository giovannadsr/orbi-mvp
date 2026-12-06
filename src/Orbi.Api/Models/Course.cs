namespace Orbi.Api.Models;

public class Course
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public string Category { get; set; } = "";
    public int DurationMinutes { get; set; }
    public bool IsPublished { get; set; } = true;
}
