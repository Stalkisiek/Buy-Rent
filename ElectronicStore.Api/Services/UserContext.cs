using System.Security.Claims;

namespace ElectronicStore.Api.Services;

public static class UserContext
{
    public static string? GetUserId(ClaimsPrincipal user)
    {
        return user.FindFirstValue(ClaimTypes.NameIdentifier);
    }
}
