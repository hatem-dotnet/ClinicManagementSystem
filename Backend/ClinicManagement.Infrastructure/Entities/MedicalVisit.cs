using System;
using System.Collections.Generic;

namespace ClinicManagement.Infrastructure.Entities;

public partial class MedicalVisit
{
    public int Id { get; set; }

    public int PatientId { get; set; }

    public int DoctorId { get; set; }

    public string Complaint { get; set; } = null!;

    public string Diagnosis { get; set; } = null!;

    public DateTime VisitDate { get; set; }

    public string? Notes { get; set; }

    public virtual Doctor Doctor { get; set; } = null!;

    public virtual Patient Patient { get; set; } = null!;

    public virtual ICollection<PrescriptionItem> PrescriptionItems { get; set; } = new List<PrescriptionItem>();
}
