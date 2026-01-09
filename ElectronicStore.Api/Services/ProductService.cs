using ElectronicStore.Api.Data;
using ElectronicStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Services;

public sealed class ProductService
{
    private readonly ApplicationDbContext _db;

    public ProductService(ApplicationDbContext db)
    {
        _db = db;
    }

    public Task<List<Product>> GetAllAsync(CancellationToken ct)
        => _db.Products.AsNoTracking().OrderBy(p => p.Id).ToListAsync(ct);

    public Task<Product?> GetByIdAsync(int id, CancellationToken ct)
        => _db.Products.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id, ct);

    public async Task<object> QueryAsync(
        string? q,
        ProductCategory? category,
        decimal? minPurchasePrice,
        decimal? maxPurchasePrice,
        int page,
        int pageSize,
        string? sort,
        CancellationToken ct)
    {
        var query = _db.Products.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim();
            query = query.Where(p => p.Name.Contains(term) || (p.Description != null && p.Description.Contains(term)));
        }

        if (category is not null)
            query = query.Where(p => p.Category == category);

        if (minPurchasePrice is not null)
            query = query.Where(p => p.PurchasePrice >= minPurchasePrice);

        if (maxPurchasePrice is not null)
            query = query.Where(p => p.PurchasePrice <= maxPurchasePrice);

        query = (sort ?? string.Empty).Trim().ToLowerInvariant() switch
        {
            "price_asc" => query.OrderBy(p => p.PurchasePrice).ThenBy(p => p.Id),
            "price_desc" => query.OrderByDescending(p => p.PurchasePrice).ThenBy(p => p.Id),
            "name_asc" => query.OrderBy(p => p.Name).ThenBy(p => p.Id),
            "name_desc" => query.OrderByDescending(p => p.Name).ThenBy(p => p.Id),
            _ => query.OrderBy(p => p.Id)
        };

        var total = await query.CountAsync(ct);
        var items = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync(ct);

        return new
        {
            page,
            pageSize,
            total,
            items
        };
    }

    public async Task<Product> CreateAsync(Product product, CancellationToken ct)
    {
        _db.Products.Add(product);
        await _db.SaveChangesAsync(ct);
        return product;
    }

    public async Task<bool> UpdateAsync(int id, Product updated, CancellationToken ct)
    {
        var existing = await _db.Products.FirstOrDefaultAsync(p => p.Id == id, ct);
        if (existing is null)
            return false;

        existing.Name = updated.Name;
        existing.Description = updated.Description;
        existing.Category = updated.Category;
        existing.PurchasePrice = updated.PurchasePrice;
        existing.RentalPricePerDay = updated.RentalPricePerDay;
        existing.Stock = updated.Stock;

        await _db.SaveChangesAsync(ct);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct)
    {
        var existing = await _db.Products.FirstOrDefaultAsync(p => p.Id == id, ct);
        if (existing is null)
            return false;

        _db.Products.Remove(existing);
        await _db.SaveChangesAsync(ct);
        return true;
    }
}
