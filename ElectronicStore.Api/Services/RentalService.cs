using ElectronicStore.Api.Data;
using ElectronicStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Services;

public sealed class RentalService
{
    private readonly ApplicationDbContext _db;

    public RentalService(ApplicationDbContext db)
    {
        _db = db;
    }

    public Task<List<Rental>> GetUserRentalsAsync(string userId, CancellationToken ct)
        => _db.Rentals.AsNoTracking()
            .Include(r => r.Product)
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.Id)
            .ToListAsync(ct);

    public async Task<(bool ok, string? error, Rental? rental)> RentAsync(string userId, int productId, int quantity, int days, CancellationToken ct)
    {
        if (quantity <= 0)
            return (false, "Quantity must be greater than zero.", null);
        if (days <= 0)
            return (false, "Days must be greater than zero.", null);

        var product = await _db.Products.FirstOrDefaultAsync(p => p.Id == productId, ct);
        if (product is null)
            return (false, "Product not found.", null);
        if (product.Stock < quantity)
            return (false, "Not enough stock.", null);

        product.Stock -= quantity;

        var rental = new Rental
        {
            UserId = userId,
            ProductId = productId,
            Quantity = quantity,
            Days = days,
            IsReturned = false,
            RentedAtUtc = DateTime.UtcNow
        };

        _db.Rentals.Add(rental);
        await _db.SaveChangesAsync(ct);

        return (true, null, rental);
    }

    public async Task<(bool ok, string? error)> ReturnAsync(string userId, int rentalId, CancellationToken ct)
    {
        var rental = await _db.Rentals.Include(r => r.Product).FirstOrDefaultAsync(r => r.Id == rentalId, ct);
        if (rental is null)
            return (false, "Rental not found.");
        if (rental.UserId != userId)
            return (false, "Forbidden.");
        if (rental.IsReturned)
            return (false, "Rental already returned.");

        rental.IsReturned = true;
        rental.ReturnedAtUtc = DateTime.UtcNow;
        rental.Product.Stock += rental.Quantity;

        await _db.SaveChangesAsync(ct);
        return (true, null);
    }
}
