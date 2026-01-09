using ElectronicStore.Api.Models.Rentals;
using ElectronicStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ElectronicStore.Api.Controllers;

[ApiController]
[Route("api/rentals")]
[Authorize]
public sealed class RentalsController : ControllerBase
{
    private readonly RentalService _rentals;

    public RentalsController(RentalService rentals)
    {
        _rentals = rentals;
    }

    [HttpGet]
    public async Task<ActionResult> GetMine(CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var rentals = await _rentals.GetUserRentalsAsync(userId, ct);
        return Ok(rentals.Select(r => new
        {
            r.Id,
            r.ProductId,
            ProductName = r.Product.Name,
            r.Quantity,
            r.Days,
            r.IsReturned,
            r.RentedAtUtc,
            r.ReturnedAtUtc
        }));
    }

    [HttpPost]
    public async Task<ActionResult> Create([FromBody] CreateRentalRequest request, CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var (ok, error, rental) = await _rentals.RentAsync(userId, request.ProductId, request.Quantity, request.Days, ct);
        if (!ok)
            return BadRequest(new { error });

        return Ok(new { rental!.Id });
    }

    [HttpPost("{rentalId:int}/return")]
    public async Task<ActionResult> Return(int rentalId, CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var (ok, error) = await _rentals.ReturnAsync(userId, rentalId, ct);
        if (!ok)
        {
            if (error == "Rental not found.")
                return NotFound();
            if (error == "Forbidden.")
                return Forbid();

            return BadRequest(new { error });
        }

        return NoContent();
    }
}
