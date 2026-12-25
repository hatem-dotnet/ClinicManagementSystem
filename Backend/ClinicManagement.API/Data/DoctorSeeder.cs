using ClinicManagement.Infrastructure.Context;
using ClinicManagement.Infrastructure.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace ClinicManagement.API.Data;

public static class DoctorSeeder
{
    public static async Task SeedAsync(
        ClinicDbContext context,
        IPasswordHasher<Doctor> passwordHasher)
    {
        if (await context.Doctors.AnyAsync())
            return;

        var doctor = new Doctor
        {
            FullName = "Dr. Ahmed Mohamed",
            Username = "doctor",
            Specialization = "General Medicine",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        doctor.PasswordHash = passwordHasher.HashPassword(
            doctor,
            "Doctor@123"
        );

        context.Doctors.Add(doctor);

        await context.SaveChangesAsync();
    }
}