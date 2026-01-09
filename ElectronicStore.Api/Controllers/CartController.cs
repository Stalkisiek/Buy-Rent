using ElectronicStore.Api.Models.Cart;
using ElectronicStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ElectronicStore.Api.Controllers;

[ApiController]
[Route("api/cart")]
[Authorize]
public sealed class CartController : ControllerBase
{
    private readonly CartService _cart;

    public CartController(CartService cart)
    {
        _cart = cart;
    }

    [HttpGet]
    public async Task<ActionResult> Get(CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var items = await _cart.GetUserCartAsync(userId, ct);
        return Ok(items.Select(i => new
        {
            i.ProductId,
            ProductName = i.Product.Name,
            i.Quantity,
            UnitPrice = i.Product.PurchasePrice
        }));
    }

    [HttpPost("items")]
    public async Task<ActionResult> Add([FromBody] AddToCartRequest request, CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var (ok, error) = await _cart.AddAsync(userId, request.ProductId, request.Quantity, ct);
        if (!ok)
            return BadRequest(new { error });

        return NoContent();
    }

    [HttpDelete("items/{productId:int}")]
    public async Task<ActionResult> Remove(int productId, CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var ok = await _cart.RemoveAsync(userId, productId, ct);
        if (!ok)
            return NotFound();

        return NoContent();
    }

    [HttpDelete]
    public async Task<ActionResult> Clear(CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        await _cart.ClearAsync(userId, ct);
        return NoContent();
    }
}
