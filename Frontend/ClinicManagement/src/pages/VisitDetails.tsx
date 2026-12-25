import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  User,
  CalendarDays,
  MapPin,
  Pill,
  Printer,
  Stethoscope,
  ClipboardList,
} from "lucide-react";

import { getVisitById, type Visit } from "../services/visits";
import "./VisitDetails.css";

export default function VisitDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [visit, setVisit] = useState<Visit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadVisit() {
      try {
        if (!id || isNaN(Number(id))) {
          throw new Error("Invalid visit ID.");
        }

        const data = await getVisitById(Number(id));
        setVisit(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load visit details."
        );
      } finally {
        setLoading(false);
      }
    }

    loadVisit();
  }, [id]);

  if (loading) {
    return <div className="details-message">Loading visit details...</div>;
  }

  if (error || !visit) {
    return (
      <div className="details-message error">
        {error || "Visit not found."}
        <br />
        <button onClick={() => navigate("/visits")}>
          Back to Visits
        </button>
      </div>
    );
  }

  return (
    <div className="visit-details-page">

      {/* Page Actions */}
      <header className="details-header no-print">
        <button
          className="back-button"
          onClick={() => navigate("/visits")}
        >
          <ArrowLeft size={18} />
          Back to Visits
        </button>

        <button
          className="print-button"
          onClick={() => window.print()}
        >
          <Printer size={18} />
          Print Prescription
        </button>
      </header>

      {/* Prescription Document */}
      <main className="prescription-document">

        {/* Header */}
        <header className="prescription-header">
          <div className="clinic-logo">
            <Stethoscope size={34} />
          </div>

          <div className="clinic-heading">
            <h1>Clinic Management System</h1>
            <p>Medical Prescription</p>
          </div>

          <div className="prescription-label">
            <span>VISIT NUMBER</span>
            <strong>#{visit.id}</strong>
          </div>
        </header>

        <div className="document-divider" />

        {/* Patient Information */}
        <section className="document-section">
          <h2 className="section-title">
            <User size={19} />
            Patient Information
          </h2>

          <div className="patient-details-grid">

            <div className="detail-item">
              <User size={19} />
              <div>
                <span>Patient Name</span>
                <strong>{visit.patient.fullName}</strong>
              </div>
            </div>

            <div className="detail-item">
              <CalendarDays size={19} />
              <div>
                <span>Visit Date</span>
                <strong>
                  {new Date(visit.visitDate).toLocaleDateString()}
                </strong>
              </div>
            </div>

            <div className="detail-item">
              <ClipboardList size={19} />
              <div>
                <span>Age</span>
                <strong>{visit.patient.age} Years</strong>
              </div>
            </div>

            <div className="detail-item">
              <MapPin size={19} />
              <div>
                <span>Address</span>
                <strong>
                  {visit.patient.address || "Not provided"}
                </strong>
              </div>
            </div>

          </div>
        </section>

        <div className="document-divider" />

        {/* Medical Information */}
        <section className="document-section">
          <h2 className="section-title">
            <Stethoscope size={19} />
            Medical Information
          </h2>

          <div className="medical-info">

            <div className="medical-info-card">
              <span>Chief Complaint</span>
              <p>{visit.complaint}</p>
            </div>

            <div className="medical-info-card">
              <span>Diagnosis</span>
              <p>{visit.diagnosis}</p>
            </div>

            {visit.notes && (
              <div className="medical-info-card notes-card">
                <span>Doctor Notes</span>
                <p>{visit.notes}</p>
              </div>
            )}

          </div>
        </section>

        <div className="document-divider" />

        {/* Prescription */}
        <section className="document-section">
          <h2 className="section-title">
            <Pill size={20} />
            Prescription
          </h2>

          {visit.prescription.length === 0 ? (
            <p className="empty-prescription">
              No medicines prescribed.
            </p>
          ) : (
            <div className="prescription-list">

              {visit.prescription.map((medicine, index) => (
                <article className="medicine-card" key={medicine.id}>

                  <h3>
                    <span>{index + 1}</span>
                    {medicine.medicineName}
                  </h3>

                  <div className="medicine-details">

                    <div>
                      <span>Dosage</span>
                      <strong>{medicine.dosage}</strong>
                    </div>

                    <div>
                      <span>Frequency</span>
                      <strong>{medicine.frequency}</strong>
                    </div>

                    <div>
                      <span>Duration</span>
                      <strong>{medicine.duration}</strong>
                    </div>

                    <div>
                      <span>Instructions</span>
                      <strong>
                        {medicine.instructions || "No instructions"}
                      </strong>
                    </div>

                  </div>
                </article>
              ))}

            </div>
          )}
        </section>

        {/* Signature */}
        <section className="doctor-signature">
          <p>Doctor's Signature</p>
          <div />
        </section>

        {/* Footer */}
        <footer className="prescription-footer">

          <div className="footer-clinic-info">
            <h3>Clinic Management System</h3>
            <p>Address: Cairo</p>
            <p>Phone: +20 1001353216</p>
          </div>

          <div className="footer-thank-you">
            <p>Thank you for trusting us with your health.</p>
            <span>Wishing you a speedy recovery.</span>
          </div>

        </footer>

      </main>
    </div>
  );
}