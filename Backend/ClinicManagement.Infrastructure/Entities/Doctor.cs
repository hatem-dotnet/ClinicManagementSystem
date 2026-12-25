using System;
using System.Collections.Generic;

namespace ClinicManagement.Infrastructure.Entities;

public partial class Doctor
{
    public int Id { get; set; }

    public string FullName { get; set; } = null!;

    public string Username { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? Specialization { get; set; }

    public bool IsActive { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<MedicalVisit> MedicalVisits { get; set; } = new List<MedicalVisit>();
}
