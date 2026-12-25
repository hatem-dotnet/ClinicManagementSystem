CREATE DATABASE ClinicManagementDB;
GO

USE ClinicManagementDB;
GO

-- 1. Doctors Table
CREATE TABLE Doctors
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(150) NOT NULL,
    Username NVARCHAR(100) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    Specialization NVARCHAR(150) NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE()
);
GO

-- 2. Patients Table
CREATE TABLE Patients
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(150) NOT NULL,
    Age TINYINT NOT NULL,
    Address NVARCHAR(300) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),

    CONSTRAINT CK_Patients_Age
    CHECK (Age BETWEEN 1 AND 120)
);
GO

-- 3. Medical Visits Table
CREATE TABLE MedicalVisits
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PatientId INT NOT NULL,
    DoctorId INT NOT NULL,
    Complaint NVARCHAR(1000) NOT NULL,
    Diagnosis NVARCHAR(1000) NOT NULL,
    VisitDate DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    Notes NVARCHAR(1000) NULL,

    CONSTRAINT FK_MedicalVisits_Patients
    FOREIGN KEY (PatientId) REFERENCES Patients(Id),

    CONSTRAINT FK_MedicalVisits_Doctors
    FOREIGN KEY (DoctorId) REFERENCES Doctors(Id)
);
GO

-- 4. Prescription Items Table
CREATE TABLE PrescriptionItems
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    MedicalVisitId INT NOT NULL,
    MedicineName NVARCHAR(200) NOT NULL,
    Dosage NVARCHAR(100) NOT NULL,
    Frequency NVARCHAR(150) NOT NULL,
    Duration NVARCHAR(100) NOT NULL,
    Instructions NVARCHAR(500) NULL,

    CONSTRAINT FK_PrescriptionItems_MedicalVisits
    FOREIGN KEY (MedicalVisitId)
    REFERENCES MedicalVisits(Id)
);
GO

-- Indexes
CREATE INDEX IX_MedicalVisits_PatientId
ON MedicalVisits(PatientId);

CREATE INDEX IX_MedicalVisits_DoctorId
ON MedicalVisits(DoctorId);

CREATE INDEX IX_PrescriptionItems_MedicalVisitId
ON PrescriptionItems(MedicalVisitId);
GO