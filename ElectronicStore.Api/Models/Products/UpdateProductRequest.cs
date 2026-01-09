using System.ComponentModel.DataAnnotations;
using ElectronicStore.Api.Models;

namespace ElectronicStore.Api.Models.Products;

public sealed class UpdateProductRequest
{
    [Required]
    [MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(400)]
    public string? Description { get; set; }

    public ProductCategory Category { get; set; }

    [Range(0, 1_000_000)]
    public decimal PurchasePrice { get; set; }

    [Range(0, 1_000_000)]
    public decimal RentalPricePerDay { get; set; }

    [Range(0, 1_000_000)]
    public int Stock { get; set; }
}
