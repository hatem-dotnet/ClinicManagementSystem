using System;
using System.Collections.Generic;
using ClinicManagement.Infrastructure.Entities;
using Microsoft.EntityFrameworkCore;

namespace ClinicManagement.Infrastructure.Context;

public partial class ClinicDbContext : DbContext
{
    public ClinicDbContext(DbContextOptions<ClinicDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Doctor> Doctors { get; set; }

    public virtual DbSet<MedicalVisit> MedicalVisits { get; set; }

    public virtual DbSet<Patient> Patients { get; set; }

    public virtual DbSet<PrescriptionItem> PrescriptionItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Doctor>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Doctors__3214EC07F7A0A759");

            entity.HasIndex(e => e.Username, "UQ__Doctors__536C85E4577C8482").IsUnique();

            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
            entity.Property(e => e.FullName).HasMaxLength(150);
            entity.Property(e => e.IsActive).HasDefaultValue(true);
            entity.Property(e => e.PasswordHash).HasMaxLength(500);
            entity.Property(e => e.Specialization).HasMaxLength(150);
            entity.Property(e => e.Username).HasMaxLength(100);
        });

        modelBuilder.Entity<MedicalVisit>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__MedicalV__3214EC071565FAC8");

            entity.HasIndex(e => e.DoctorId, "IX_MedicalVisits_DoctorId");

            entity.HasIndex(e => e.PatientId, "IX_MedicalVisits_PatientId");

            entity.Property(e => e.Complaint).HasMaxLength(1000);
            entity.Property(e => e.Diagnosis).HasMaxLength(1000);
            entity.Property(e => e.Notes).HasMaxLength(1000);
            entity.Property(e => e.VisitDate).HasDefaultValueSql("(getutcdate())");

            entity.HasOne(d => d.Doctor).WithMany(p => p.MedicalVisits)
                .HasForeignKey(d => d.DoctorId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MedicalVisits_Doctors");

            entity.HasOne(d => d.Patient).WithMany(p => p.MedicalVisits)
                .HasForeignKey(d => d.PatientId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MedicalVisits_Patients");
        });

        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Patients__3214EC074681F006");

            entity.Property(e => e.Address).HasMaxLength(300);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
            entity.Property(e => e.FullName).HasMaxLength(150);
        });

        modelBuilder.Entity<PrescriptionItem>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Prescrip__3214EC075AEF2A0A");

            entity.HasIndex(e => e.MedicalVisitId, "IX_PrescriptionItems_MedicalVisitId");

            entity.Property(e => e.Dosage).HasMaxLength(100);
            entity.Property(e => e.Duration).HasMaxLength(100);
            entity.Property(e => e.Frequency).HasMaxLength(150);
            entity.Property(e => e.Instructions).HasMaxLength(500);
            entity.Property(e => e.MedicineName).HasMaxLength(200);

            entity.HasOne(d => d.MedicalVisit).WithMany(p => p.PrescriptionItems)
                .HasForeignKey(d => d.MedicalVisitId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PrescriptionItems_MedicalVisits");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
