using ElectronicStore.Api.Models;
using ElectronicStore.Api.Models.Products;
using ElectronicStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;

namespace ElectronicStore.Api.Controllers;

[ApiController]
[Route("api/products")]
public sealed class ProductsController : ControllerBase
{
    private readonly ProductService _products;

    public ProductsController(ProductService products)
    {
        _products = products;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult> GetAll(
        [FromQuery] string? q,
        [FromQuery] ProductCategory? category,
        [FromQuery] decimal? minPurchasePrice,
        [FromQuery] decimal? maxPurchasePrice,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        [FromQuery] string? sort = null,
        CancellationToken ct = default)
    {
        if (page <= 0)
            return BadRequest(new { error = "Page must be greater than zero." });
        if (pageSize <= 0 || pageSize > 200)
            return BadRequest(new { error = "PageSize must be between 1 and 200." });

        var result = await _products.QueryAsync(q, category, minPurchasePrice, maxPurchasePrice, page, pageSize, sort, ct);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<ActionResult<Product>> GetById(int id, CancellationToken ct)
    {
        var product = await _products.GetByIdAsync(id, ct);
        if (product is null)
            return NotFound();

        return Ok(product);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Product>> Create([FromBody] CreateProductRequest request, CancellationToken ct)
    {
        var created = await _products.CreateAsync(new Product
        {
            Name = request.Name,
            Description = request.Description,
            Category = request.Category,
            PurchasePrice = request.PurchasePrice,
            RentalPricePerDay = request.RentalPricePerDay,
            Stock = request.Stock
        }, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdateProductRequest request, CancellationToken ct)
    {
        var ok = await _products.UpdateAsync(id, new Product
        {
            Name = request.Name,
            Description = request.Description,
            Category = request.Category,
            PurchasePrice = request.PurchasePrice,
            RentalPricePerDay = request.RentalPricePerDay,
            Stock = request.Stock
        }, ct);
        if (!ok)
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult> Delete(int id, CancellationToken ct)
    {
        var ok = await _products.DeleteAsync(id, ct);
        if (!ok)
            return NotFound();

        return NoContent();
    }
}
