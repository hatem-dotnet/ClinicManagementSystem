using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ClinicManagement.API.DTOs;
using ClinicManagement.Infrastructure.Context;
using ClinicManagement.Infrastructure.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace ClinicManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ClinicDbContext _context;
    private readonly IPasswordHasher<Doctor> _passwordHasher;
    private readonly IConfiguration _configuration;

    public AuthController(
        ClinicDbContext context,
        IPasswordHasher<Doctor> passwordHasher,
        IConfiguration configuration)
    {
        _context = context;
        _passwordHasher = passwordHasher;
        _configuration = configuration;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var doctor = await _context.Doctors
            .FirstOrDefaultAsync(d => d.Username == request.Username);

        if (doctor == null || !doctor.IsActive)
        {
            return Unauthorized(new
            {
                message = "Invalid username or password."
            });
        }

        var passwordResult = _passwordHasher.VerifyHashedPassword(
            doctor,
            doctor.PasswordHash,
            request.Password
        );

        if (passwordResult == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new
            {
                message = "Invalid username or password."
            });
        }

        var jwtSettings = _configuration.GetSection("Jwt");

        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, doctor.Id.ToString()),
            new(ClaimTypes.Name, doctor.FullName),
            new(ClaimTypes.Role, "Doctor")
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtSettings["Key"]!)
        );

        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            issuer: jwtSettings["Issuer"],
            audience: jwtSettings["Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(
                double.Parse(jwtSettings["DurationInMinutes"]!)
            ),
            signingCredentials: credentials
        );

        return Ok(new
        {
            message = "Login successful.",
            token = new JwtSecurityTokenHandler().WriteToken(token),
            doctor = new
            {
                doctor.Id,
                doctor.FullName,
                doctor.Username,
                doctor.Specialization
            }
        });
    }
}