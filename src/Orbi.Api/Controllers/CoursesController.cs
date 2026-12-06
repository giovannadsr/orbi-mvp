using Microsoft.AspNetCore.Mvc;
using Orbi.Api.Models;
using Orbi.Api.Services;

namespace Orbi.Api.Controllers;

[ApiController]
[Route("api/courses")]
public class CoursesController(CourseService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<Course>>> GetAll() =>
        Ok(await service.GetAllAsync());

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Course>> GetById(Guid id)
    {
        var course = await service.GetByIdAsync(id);
        return course is null ? NotFound() : Ok(course);
    }

    [HttpPost]
    public async Task<ActionResult<Course>> Create(Course course)
    {
        try
        {
            var created = await service.CreateAsync(course);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, Course course)
    {
        try
        {
            return await service.UpdateAsync(id, course) ? NoContent() : NotFound();
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id) =>
        await service.DeleteAsync(id) ? NoContent() : NotFound();
}
