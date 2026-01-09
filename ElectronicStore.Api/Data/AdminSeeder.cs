using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace ElectronicStore.Api.Data;

public static class AdminSeeder
{
    public static async Task SeedAsync(IServiceProvider services)
    {
        using var scope = services.CreateScope();

        var configuration = scope.ServiceProvider.GetRequiredService<IConfiguration>();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

        var email = configuration["Admin:Email"];
        var password = configuration["Admin:Password"];

        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
            return;

        if (!await roleManager.RoleExistsAsync("Admin"))
            await roleManager.CreateAsync(new IdentityRole("Admin"));

        var existing = await userManager.FindByEmailAsync(email);
        if (existing is null)
        {
            var created = await userManager.CreateAsync(new ApplicationUser { Email = email, UserName = email }, password);
            if (!created.Succeeded)
                return;

            existing = await userManager.FindByEmailAsync(email);
            if (existing is null)
                return;
        }

        if (!await userManager.IsInRoleAsync(existing, "Admin"))
            await userManager.AddToRoleAsync(existing, "Admin");
    }
}
