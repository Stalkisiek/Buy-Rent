using System.ComponentModel.DataAnnotations;

namespace ElectronicStore.Api.Models.Rentals;

public sealed class CreateRentalRequest
{
    [Range(1, int.MaxValue)]
    public int ProductId { get; set; }

    [Range(1, 1_000_000)]
    public int Quantity { get; set; }

    [Range(1, 3650)]
    public int Days { get; set; }
}
