using ElectronicStore.Api.Data;
using ElectronicStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Services;

public sealed class CheckoutService
{
    private readonly ApplicationDbContext _db;

    public CheckoutService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<(bool ok, string? error, int purchasedCount)> PurchaseCartAsync(string userId, CancellationToken ct)
    {
        var cartItems = await _db.CartItems
            .Include(ci => ci.Product)
            .Where(ci => ci.UserId == userId)
            .ToListAsync(ct);

        if (cartItems.Count == 0)
            return (false, "Cart is empty.", 0);

        foreach (var item in cartItems)
        {
            if (item.Product.Stock < item.Quantity)
                return (false, $"Not enough stock for '{item.Product.Name}'.", 0);
        }

        foreach (var item in cartItems)
        {
            item.Product.Stock -= item.Quantity;

            _db.PurchaseItems.Add(new PurchaseItem
            {
                UserId = userId,
                ProductId = item.ProductId,
                Quantity = item.Quantity,
                UnitPrice = item.Product.PurchasePrice,
                PurchasedAtUtc = DateTime.UtcNow
            });
        }

        _db.CartItems.RemoveRange(cartItems);
        await _db.SaveChangesAsync(ct);

        return (true, null, cartItems.Count);
    }
}
