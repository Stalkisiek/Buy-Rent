using System.ComponentModel.DataAnnotations;

namespace ElectronicStore.Api.Models;

public sealed class PurchaseItem
{
    public int Id { get; set; }

    [Required]
    public string UserId { get; set; } = string.Empty;

    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;

    [Range(1, 1_000_000)]
    public int Quantity { get; set; }

    public decimal UnitPrice { get; set; }

    public DateTime PurchasedAtUtc { get; set; } = DateTime.UtcNow;
}
