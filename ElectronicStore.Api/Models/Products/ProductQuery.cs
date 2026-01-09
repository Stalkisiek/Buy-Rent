using ElectronicStore.Api.Models;

namespace ElectronicStore.Api.Models.Products;

public sealed class ProductQuery
{
    public string? Search { get; set; }
    public ProductCategory? Category { get; set; }
    public decimal? MinPurchasePrice { get; set; }
    public decimal? MaxPurchasePrice { get; set; }

    public string? SortBy { get; set; }
    public string? SortDir { get; set; }

    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
}
