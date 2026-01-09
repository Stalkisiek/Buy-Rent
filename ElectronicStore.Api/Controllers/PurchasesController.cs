using ElectronicStore.Api.Data;
using ElectronicStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Controllers;

[ApiController]
[Route("api/purchases")]
[Authorize]
public sealed class PurchasesController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public PurchasesController(ApplicationDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult> GetMine(CancellationToken ct)
    {
        var userId = UserContext.GetUserId(User);
        if (userId is null)
            return Unauthorized();

        var items = await _db.PurchaseItems.AsNoTracking()
            .Include(p => p.Product)
            .Where(p => p.UserId == userId)
            .OrderByDescending(p => p.Id)
            .ToListAsync(ct);

        return Ok(items.Select(p => new
        {
            p.Id,
            p.ProductId,
            ProductName = p.Product.Name,
            p.Quantity,
            p.UnitPrice,
            p.PurchasedAtUtc
        }));
    }
}
