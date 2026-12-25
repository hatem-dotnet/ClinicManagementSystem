using System.ComponentModel.DataAnnotations;

namespace ClinicManagement.API.DTOs.Visits;

public class CreateVisitRequest
{
    [Required]
    [MaxLength(150)]
    public string PatientName { get; set; } = string.Empty;

    [Range(1, 120)]
    public int Age { get; set; }

    [MaxLength(500)]
    public string? Address { get; set; }

    [Required]
    [MaxLength(1000)]
    public string Complaint { get; set; } = string.Empty;

    [Required]
    [MaxLength(1000)]
    public string Diagnosis { get; set; } = string.Empty;

    public string? Notes { get; set; }

    public List<PrescriptionItemRequest> PrescriptionItems { get; set; }
        = new();
}

public class PrescriptionItemRequest
{
    [Required]
    [MaxLength(200)]
    public string MedicineName { get; set; } = string.Empty;

    [Required]
    public string Dosage { get; set; } = string.Empty;

    [Required]
    public string Frequency { get; set; } = string.Empty;

    [Required]
    public string Duration { get; set; } = string.Empty;

    public string? Instructions { get; set; }
}