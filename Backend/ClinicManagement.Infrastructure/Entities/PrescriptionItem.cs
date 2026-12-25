using System;
using System.Collections.Generic;

namespace ClinicManagement.Infrastructure.Entities;

public partial class PrescriptionItem
{
    public int Id { get; set; }

    public int MedicalVisitId { get; set; }

    public string MedicineName { get; set; } = null!;

    public string Dosage { get; set; } = null!;

    public string Frequency { get; set; } = null!;

    public string Duration { get; set; } = null!;

    public string? Instructions { get; set; }

    public virtual MedicalVisit MedicalVisit { get; set; } = null!;
}
