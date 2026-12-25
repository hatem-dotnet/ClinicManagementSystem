using System.Security.Claims;
using ClinicManagement.API.DTOs.Visits;
using ClinicManagement.Infrastructure.Context;
using ClinicManagement.Infrastructure.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClinicManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Doctor")]
public class VisitsController : ControllerBase
{
    private readonly ClinicDbContext _context;

    public VisitsController(ClinicDbContext context)
    {
        _context = context;
    }

    // Create Patient + Medical Visit + Prescription
    [HttpPost]
    public async Task<IActionResult> CreateVisit(
        CreateVisitRequest request)
    {
        var doctorIdClaim = User.FindFirstValue(
            ClaimTypes.NameIdentifier);

        if (!int.TryParse(doctorIdClaim, out var doctorId))
            return Unauthorized();

        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        try
        {
            var patient = new Patient
            {
                FullName = request.PatientName,
                Age = (byte)request.Age,
                Address = request.Address,
                CreatedAt = DateTime.UtcNow
            };

            _context.Patients.Add(patient);

            await _context.SaveChangesAsync();

            var visit = new MedicalVisit
            {
                PatientId = patient.Id,
                DoctorId = doctorId,
                Complaint = request.Complaint,
                Diagnosis = request.Diagnosis,
                VisitDate = DateTime.UtcNow,
                Notes = request.Notes
            };

            _context.MedicalVisits.Add(visit);

            await _context.SaveChangesAsync();

            var prescriptionItems = request.PrescriptionItems
                .Select(item => new PrescriptionItem
                {
                    MedicalVisitId = visit.Id,
                    MedicineName = item.MedicineName,
                    Dosage = item.Dosage,
                    Frequency = item.Frequency,
                    Duration = item.Duration,
                    Instructions = item.Instructions
                })
                .ToList();

            if (prescriptionItems.Any())
            {
                _context.PrescriptionItems.AddRange(
                    prescriptionItems);

                await _context.SaveChangesAsync();
            }

            await transaction.CommitAsync();

            return CreatedAtAction(
                nameof(GetVisitById),
                new { id = visit.Id },
                new
                {
                    message = "Medical visit created successfully.",
                    patientId = patient.Id,
                    visitId = visit.Id,
                    doctorId = doctorId
                });
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // Get Doctor's Visits
    [HttpGet]
    public async Task<IActionResult> GetMyVisits()
    {
        var doctorIdClaim = User.FindFirstValue(
            ClaimTypes.NameIdentifier);

        if (!int.TryParse(doctorIdClaim, out var doctorId))
            return Unauthorized();

        var visits = await _context.MedicalVisits
            .AsNoTracking()
            .Where(v => v.DoctorId == doctorId)
            .Include(v => v.Patient)
            .Include(v => v.PrescriptionItems)
            .OrderByDescending(v => v.VisitDate)
            .Select(v => new
            {
                v.Id,
                v.VisitDate,
                Patient = new
                {
                    v.Patient.Id,
                    v.Patient.FullName,
                    v.Patient.Age,
                    v.Patient.Address
                },
                v.Complaint,
                v.Diagnosis,
                v.Notes,
                Prescription = v.PrescriptionItems.Select(p => new
                {
                    p.Id,
                    p.MedicineName,
                    p.Dosage,
                    p.Frequency,
                    p.Duration,
                    p.Instructions
                })
            })
            .ToListAsync();

        return Ok(visits);
    }

    // Get Visit By ID
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetVisitById(int id)
    {
        var doctorIdClaim = User.FindFirstValue(
            ClaimTypes.NameIdentifier);

        if (!int.TryParse(doctorIdClaim, out var doctorId))
            return Unauthorized();

        var visit = await _context.MedicalVisits
            .AsNoTracking()
            .Where(v => v.Id == id && v.DoctorId == doctorId)
            .Include(v => v.Patient)
            .Include(v => v.PrescriptionItems)
            .Select(v => new
            {
                v.Id,
                v.VisitDate,
                Patient = new
                {
                    v.Patient.Id,
                    v.Patient.FullName,
                    v.Patient.Age,
                    v.Patient.Address
                },
                v.Complaint,
                v.Diagnosis,
                v.Notes,
                Prescription = v.PrescriptionItems.Select(p => new
                {
                    p.Id,
                    p.MedicineName,
                    p.Dosage,
                    p.Frequency,
                    p.Duration,
                    p.Instructions
                })
            })
            .FirstOrDefaultAsync();

        if (visit == null)
            return NotFound();

        return Ok(visit);
    }
}