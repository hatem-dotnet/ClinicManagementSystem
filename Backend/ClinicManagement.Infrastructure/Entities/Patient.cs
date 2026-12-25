using System;
using System.Collections.Generic;

namespace ClinicManagement.Infrastructure.Entities;

public partial class Patient
{
    public int Id { get; set; }

    public string FullName { get; set; } = null!;

    public byte Age { get; set; }

    public string? Address { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<MedicalVisit> MedicalVisits { get; set; } = new List<MedicalVisit>();
}
