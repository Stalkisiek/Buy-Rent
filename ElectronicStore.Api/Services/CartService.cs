using ElectronicStore.Api.Data;
using ElectronicStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Services;

public sealed class CartService
{
    private readonly ApplicationDbContext _db;

    public CartService(ApplicationDbContext db)
    {
        _db = db;
    }

    public Task<List<CartItem>> GetUserCartAsync(string userId, CancellationToken ct)
        => _db.CartItems.AsNoTracking()
            .Include(ci => ci.Product)
            .Where(ci => ci.UserId == userId)
            .OrderBy(ci => ci.Id)
            .ToListAsync(ct);

    public async Task<(bool ok, string? error)> AddAsync(string userId, int productId, int quantity, CancellationToken ct)
    {
        if (quantity <= 0)
            return (false, "Quantity must be greater than zero.");

        var product = await _db.Products.FirstOrDefaultAsync(p => p.Id == productId, ct);
        if (product is null)
            return (false, "Product not found.");

        var existing = await _db.CartItems.FirstOrDefaultAsync(ci => ci.UserId == userId && ci.ProductId == productId, ct);
        var currentQty = existing?.Quantity ?? 0;
        var newTotal = currentQty + quantity;

        if (product.Stock < newTotal)
            return (false, "Not enough stock.");

        if (existing is null)
        {
            _db.CartItems.Add(new CartItem
            {
                UserId = userId,
                ProductId = productId,
                Quantity = quantity
            });
        }
        else
        {
            existing.Quantity = newTotal;
        }

        await _db.SaveChangesAsync(ct);
        return (true, null);
    }

    public async Task<bool> RemoveAsync(string userId, int productId, CancellationToken ct)
    {
        var existing = await _db.CartItems.FirstOrDefaultAsync(ci => ci.UserId == userId && ci.ProductId == productId, ct);
        if (existing is null)
            return false;

        _db.CartItems.Remove(existing);
        await _db.SaveChangesAsync(ct);
        return true;
    }

    public async Task ClearAsync(string userId, CancellationToken ct)
    {
        var items = await _db.CartItems.Where(ci => ci.UserId == userId).ToListAsync(ct);
        _db.CartItems.RemoveRange(items);
        await _db.SaveChangesAsync(ct);
    }
}
