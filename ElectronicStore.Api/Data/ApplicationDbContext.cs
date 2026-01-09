using ElectronicStore.Api.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStore.Api.Data;

public sealed class ApplicationDbContext : IdentityDbContext<ApplicationUser, IdentityRole, string>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<PurchaseItem> PurchaseItems => Set<PurchaseItem>();
    public DbSet<Rental> Rentals => Set<Rental>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<CartItem>()
            .HasIndex(x => new { x.UserId, x.ProductId })
            .IsUnique();

        builder.Entity<Product>()
            .Property(x => x.PurchasePrice)
            .HasPrecision(18, 2);

        builder.Entity<Product>()
            .Property(x => x.RentalPricePerDay)
            .HasPrecision(18, 2);

        builder.Entity<PurchaseItem>()
            .Property(x => x.UnitPrice)
            .HasPrecision(18, 2);

        builder.Entity<Product>().HasData(
            new Product
            {
                Id = 1,
                Name = "Gaming Laptop",
                Description = "16-inch laptop with dedicated GPU",
                Category = ProductCategory.Computer,
                PurchasePrice = 1499.00m,
                RentalPricePerDay = 49.00m,
                Stock = 5,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 2,
                Name = "Smartphone Pro",
                Description = "Flagship smartphone",
                Category = ProductCategory.Phone,
                PurchasePrice = 999.00m,
                RentalPricePerDay = 29.00m,
                Stock = 10,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 3,
                Name = "VR Headset",
                Description = "Standalone VR headset",
                Category = ProductCategory.Vr,
                PurchasePrice = 499.00m,
                RentalPricePerDay = 19.00m,
                Stock = 7,
                CreatedAtUtc = DateTime.UnixEpoch
            }
            ,
            new Product
            {
                Id = 4,
                Name = "Ultrabook 14",
                Description = "Lightweight 14-inch productivity laptop",
                Category = ProductCategory.Computer,
                PurchasePrice = 1199.00m,
                RentalPricePerDay = 39.00m,
                Stock = 6,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 5,
                Name = "Desktop PC Tower",
                Description = "Mid-range desktop PC for home and office",
                Category = ProductCategory.Computer,
                PurchasePrice = 899.00m,
                RentalPricePerDay = 29.00m,
                Stock = 4,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 6,
                Name = "4K Gaming Monitor 27\"",
                Description = "27-inch 4K 144Hz monitor",
                Category = ProductCategory.Accessory,
                PurchasePrice = 449.00m,
                RentalPricePerDay = 14.00m,
                Stock = 8,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 7,
                Name = "Mechanical Keyboard",
                Description = "RGB mechanical keyboard with hot-swap switches",
                Category = ProductCategory.Accessory,
                PurchasePrice = 129.00m,
                RentalPricePerDay = 4.00m,
                Stock = 20,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 8,
                Name = "Wireless Gaming Mouse",
                Description = "Lightweight wireless mouse with fast sensor",
                Category = ProductCategory.Accessory,
                PurchasePrice = 79.00m,
                RentalPricePerDay = 3.00m,
                Stock = 25,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 9,
                Name = "Noise Cancelling Headphones",
                Description = "Over-ear headphones with active noise cancellation",
                Category = ProductCategory.Accessory,
                PurchasePrice = 249.00m,
                RentalPricePerDay = 8.00m,
                Stock = 12,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 10,
                Name = "Bluetooth Speaker",
                Description = "Portable waterproof speaker",
                Category = ProductCategory.Accessory,
                PurchasePrice = 99.00m,
                RentalPricePerDay = 3.50m,
                Stock = 18,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 11,
                Name = "Smartphone Lite",
                Description = "Affordable smartphone with long battery life",
                Category = ProductCategory.Phone,
                PurchasePrice = 349.00m,
                RentalPricePerDay = 12.00m,
                Stock = 15,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 12,
                Name = "Foldable Phone",
                Description = "Foldable smartphone with large inner display",
                Category = ProductCategory.Phone,
                PurchasePrice = 1499.00m,
                RentalPricePerDay = 49.00m,
                Stock = 3,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 13,
                Name = "Phone Fast Charger 65W",
                Description = "USB-C fast charger with Power Delivery",
                Category = ProductCategory.Accessory,
                PurchasePrice = 39.00m,
                RentalPricePerDay = 2.00m,
                Stock = 40,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 14,
                Name = "USB-C Cable 2m",
                Description = "Durable braided USB-C to USB-C cable",
                Category = ProductCategory.Accessory,
                PurchasePrice = 14.00m,
                RentalPricePerDay = 1.00m,
                Stock = 60,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 15,
                Name = "VR Controllers Pair",
                Description = "Replacement motion controllers for VR",
                Category = ProductCategory.Vr,
                PurchasePrice = 169.00m,
                RentalPricePerDay = 6.00m,
                Stock = 9,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 16,
                Name = "VR Link Cable",
                Description = "High-speed cable for PC VR streaming",
                Category = ProductCategory.Accessory,
                PurchasePrice = 49.00m,
                RentalPricePerDay = 2.50m,
                Stock = 16,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 17,
                Name = "Game Console X",
                Description = "Latest generation home console",
                Category = ProductCategory.Console,
                PurchasePrice = 499.00m,
                RentalPricePerDay = 18.00m,
                Stock = 7,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 18,
                Name = "Game Console S",
                Description = "Compact console for digital games",
                Category = ProductCategory.Console,
                PurchasePrice = 299.00m,
                RentalPricePerDay = 12.00m,
                Stock = 10,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 19,
                Name = "Console Controller",
                Description = "Wireless controller with haptic feedback",
                Category = ProductCategory.Accessory,
                PurchasePrice = 69.00m,
                RentalPricePerDay = 3.00m,
                Stock = 22,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 20,
                Name = "Charging Dock",
                Description = "Dual controller charging station",
                Category = ProductCategory.Accessory,
                PurchasePrice = 34.00m,
                RentalPricePerDay = 2.00m,
                Stock = 17,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 21,
                Name = "External SSD 1TB",
                Description = "Portable USB-C SSD with 1TB capacity",
                Category = ProductCategory.Accessory,
                PurchasePrice = 109.00m,
                RentalPricePerDay = 4.00m,
                Stock = 14,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 22,
                Name = "Wi-Fi 6 Router",
                Description = "Dual-band Wi-Fi 6 router",
                Category = ProductCategory.Accessory,
                PurchasePrice = 129.00m,
                RentalPricePerDay = 5.00m,
                Stock = 11,
                CreatedAtUtc = DateTime.UnixEpoch
            },
            new Product
            {
                Id = 23,
                Name = "Webcam 1080p",
                Description = "1080p webcam with built-in microphone",
                Category = ProductCategory.Accessory,
                PurchasePrice = 59.00m,
                RentalPricePerDay = 3.00m,
                Stock = 19,
                CreatedAtUtc = DateTime.UnixEpoch
            }
        );
    }
}
