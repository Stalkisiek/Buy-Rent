using System.ComponentModel.DataAnnotations;

namespace ElectronicStore.Api.Models.Cart;

public sealed class AddToCartRequest
{
    [Range(1, int.MaxValue)]
    public int ProductId { get; set; }

    [Range(1, 1_000_000)]
    public int Quantity { get; set; }
}
