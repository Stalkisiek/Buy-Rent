using ElectronicStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ElectronicStore.Api.Controllers;

[ApiController]
[Route("api/checkout")]
[Authorize]
public sealed class CheckoutController : ControllerBase
{
    private readonly CheckoutService _checkout;

    public CheckoutController(CheckoutService checkout)
    {
        _checkout = checkout;
    }

    [HttpPost("purchase")]
    public async Task<ActionResult> Purchase(CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var (ok, error, purchasedCount) = await _checkout.PurchaseCartAsync(userId, ct);
        if (!ok)
            return BadRequest(new { error });

        return Ok(new { purchasedCount });
    }
}
