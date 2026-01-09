using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ElectronicStore.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class SeedMoreProducts : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Category", "CreatedAtUtc", "Description", "Name", "PurchasePrice", "RentalPricePerDay", "Stock" },
                values: new object[,]
                {
                    { 4, 1, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Lightweight 14-inch productivity laptop", "Ultrabook 14", 1199.00m, 39.00m, 6 },
                    { 5, 1, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Mid-range desktop PC for home and office", "Desktop PC Tower", 899.00m, 29.00m, 4 },
                    { 6, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "27-inch 4K 144Hz monitor", "4K Gaming Monitor 27\"", 449.00m, 14.00m, 8 },
                    { 7, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "RGB mechanical keyboard with hot-swap switches", "Mechanical Keyboard", 129.00m, 4.00m, 20 },
                    { 8, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Lightweight wireless mouse with fast sensor", "Wireless Gaming Mouse", 79.00m, 3.00m, 25 },
                    { 9, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Over-ear headphones with active noise cancellation", "Noise Cancelling Headphones", 249.00m, 8.00m, 12 },
                    { 10, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Portable waterproof speaker", "Bluetooth Speaker", 99.00m, 3.50m, 18 },
                    { 11, 2, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Affordable smartphone with long battery life", "Smartphone Lite", 349.00m, 12.00m, 15 },
                    { 12, 2, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Foldable smartphone with large inner display", "Foldable Phone", 1499.00m, 49.00m, 3 },
                    { 13, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "USB-C fast charger with Power Delivery", "Phone Fast Charger 65W", 39.00m, 2.00m, 40 },
                    { 14, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Durable braided USB-C to USB-C cable", "USB-C Cable 2m", 14.00m, 1.00m, 60 },
                    { 15, 3, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Replacement motion controllers for VR", "VR Controllers Pair", 169.00m, 6.00m, 9 },
                    { 16, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "High-speed cable for PC VR streaming", "VR Link Cable", 49.00m, 2.50m, 16 },
                    { 17, 4, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Latest generation home console", "Game Console X", 499.00m, 18.00m, 7 },
                    { 18, 4, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Compact console for digital games", "Game Console S", 299.00m, 12.00m, 10 },
                    { 19, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Wireless controller with haptic feedback", "Console Controller", 69.00m, 3.00m, 22 },
                    { 20, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Dual controller charging station", "Charging Dock", 34.00m, 2.00m, 17 },
                    { 21, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Portable USB-C SSD with 1TB capacity", "External SSD 1TB", 109.00m, 4.00m, 14 },
                    { 22, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "Dual-band Wi-Fi 6 router", "Wi-Fi 6 Router", 129.00m, 5.00m, 11 },
                    { 23, 5, new DateTime(1970, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), "1080p webcam with built-in microphone", "Webcam 1080p", 59.00m, 3.00m, 19 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 21);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 22);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 23);
        }
    }
}
