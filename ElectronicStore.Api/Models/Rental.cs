using System.ComponentModel.DataAnnotations;

namespace ElectronicStore.Api.Models;

public sealed class Rental
{
    public int Id { get; set; }

    [Required]
    public string UserId { get; set; } = string.Empty;

    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;

    [Range(1, 1_000_000)]
    public int Quantity { get; set; }

    [Range(1, 3650)]
    public int Days { get; set; }

    public bool IsReturned { get; set; }

    public DateTime RentedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? ReturnedAtUtc { get; set; }
}
