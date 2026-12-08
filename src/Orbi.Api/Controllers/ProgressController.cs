using Microsoft.AspNetCore.Mvc;
using Orbi.Api.Models;
using Orbi.Api.Services;

namespace Orbi.Api.Controllers;

[ApiController]
[Route("api/progress")]
public class ProgressController(ProgressService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<LearningProgress>>> GetAll() =>
        Ok(await service.GetAllAsync());

    public record UpdateProgressRequest(Guid CourseId, ProgressStatus Status);

    [HttpPut]
    public async Task<IActionResult> Update(UpdateProgressRequest request)
    {
        try
        {
            var result = await service.UpdateAsync(request.CourseId, request.Status);
            return result is null ? NotFound(new { message = "Conteúdo não encontrado." }) : Ok(result);
        }
        catch (ArgumentOutOfRangeException)
        {
            return BadRequest(new { message = "Status de progresso inválido." });
        }
    }
}
