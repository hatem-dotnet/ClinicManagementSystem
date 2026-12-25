import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  User,
  ClipboardList,
  Pill
} from "lucide-react";

import "./NewVisit.css";

interface PrescriptionItem {
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export default function NewVisit() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");

  const [complaint, setComplaint] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");

  const [prescriptions, setPrescriptions] = useState<
    PrescriptionItem[]
  >([
    {
      medicineName: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: ""
    }
  ]);

  function addPrescription() {
    setPrescriptions([
      ...prescriptions,
      {
        medicineName: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: ""
      }
    ]);
  }

  function removePrescription(index: number) {
    setPrescriptions(
      prescriptions.filter((_, i) => i !== index)
    );
  }

  function updatePrescription(
    index: number,
    field: keyof PrescriptionItem,
    value: string
  ) {
    const updated = [...prescriptions];

    updated[index] = {
      ...updated[index],
      [field]: value
    };

    setPrescriptions(updated);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const requestBody = {
      patientName,
      age: Number(age),
      address,
      complaint,
      diagnosis,
      notes,
      prescriptionItems: prescriptions.filter(
        item => item.medicineName.trim() !== ""
      )
    };

    try {
      const response = await fetch(
        "https://localhost:7062/api/Visits",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(requestBody)
        }
      );

      const data = await response.json().catch(() => null);

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("doctor");
        navigate("/");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to create medical visit."
        );
      }

      setSuccess("Medical visit created successfully!");

      setPatientName("");
      setAge("");
      setAddress("");
      setComplaint("");
      setDiagnosis("");
      setNotes("");

      setPrescriptions([
        {
          medicineName: "",
          dosage: "",
          frequency: "",
          duration: "",
          instructions: ""
        }
      ]);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="visit-page">

      <header className="visit-header">
        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <h1>New Medical Visit</h1>
        <p>Register patient information and medical details.</p>
      </header>

      <form onSubmit={handleSubmit}>

        {/* Patient Information */}

        <section className="visit-card">

          <div className="section-title">
            <User size={22} />
            <h2>Patient Information</h2>
          </div>

          <div className="form-grid">

            <div className="form-field">
              <label>Patient Full Name *</label>
              <input
                type="text"
                value={patientName}
                onChange={e => setPatientName(e.target.value)}
                placeholder="Enter patient name"
                maxLength={150}
                required
              />
            </div>

            <div className="form-field">
              <label>Age *</label>
              <input
                type="number"
                value={age}
                onChange={e => setAge(e.target.value)}
                placeholder="Enter age"
                min="1"
                max="120"
                required
              />
            </div>

            <div className="form-field full-width">
              <label>Address</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter patient address"
                maxLength={500}
              />
            </div>

          </div>
        </section>

        {/* Medical Information */}

        <section className="visit-card">

          <div className="section-title">
            <ClipboardList size={22} />
            <h2>Medical Information</h2>
          </div>

          <div className="form-grid">

            <div className="form-field full-width">
              <label>Chief Complaint *</label>
              <textarea
                value={complaint}
                onChange={e => setComplaint(e.target.value)}
                placeholder="Describe the patient's complaint..."
                required
              />
            </div>

            <div className="form-field full-width">
              <label>Diagnosis *</label>
              <textarea
                value={diagnosis}
                onChange={e => setDiagnosis(e.target.value)}
                placeholder="Enter medical diagnosis..."
                required
              />
            </div>

            <div className="form-field full-width">
              <label>Additional Notes</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Additional medical notes..."
              />
            </div>

          </div>
        </section>

        {/* Prescription */}

        <section className="visit-card">

          <div className="prescription-header">
            <div className="section-title">
              <Pill size={22} />
              <h2>Prescription</h2>
            </div>

            <button
              type="button"
              className="add-medicine-button"
              onClick={addPrescription}
            >
              <Plus size={17} />
              Add Medicine
            </button>
          </div>

          {prescriptions.map((item, index) => (

            <div className="medicine-box" key={index}>

              <div className="medicine-title">
                <h3>Medicine {index + 1}</h3>

                <button
                  type="button"
                  className="remove-medicine"
                  onClick={() => removePrescription(index)}
                >
                  <Trash2 size={17} />
                  Remove
                </button>
              </div>

              <div className="form-grid">

                <div className="form-field">
                  <label>Medicine Name</label>
                  <input
                    value={item.medicineName}
                    onChange={e =>
                      updatePrescription(
                        index,
                        "medicineName",
                        e.target.value
                      )
                    }
                    placeholder="Medicine name"
                  />
                </div>

                <div className="form-field">
                  <label>Dosage</label>
                  <input
                    value={item.dosage}
                    onChange={e =>
                      updatePrescription(
                        index,
                        "dosage",
                        e.target.value
                      )
                    }
                    placeholder="e.g. 500 mg"
                  />
                </div>

                <div className="form-field">
                  <label>Frequency</label>
                  <input
                    value={item.frequency}
                    onChange={e =>
                      updatePrescription(
                        index,
                        "frequency",
                        e.target.value
                      )
                    }
                    placeholder="e.g. Twice daily"
                  />
                </div>

                <div className="form-field">
                  <label>Duration</label>
                  <input
                    value={item.duration}
                    onChange={e =>
                      updatePrescription(
                        index,
                        "duration",
                        e.target.value
                      )
                    }
                    placeholder="e.g. 5 days"
                  />
                </div>

                <div className="form-field full-width">
                  <label>Instructions</label>
                  <input
                    value={item.instructions}
                    onChange={e =>
                      updatePrescription(
                        index,
                        "instructions",
                        e.target.value
                      )
                    }
                    placeholder="e.g. After meals"
                  />
                </div>

              </div>
            </div>

          ))}

        </section>

        {error && (
          <div className="visit-error">{error}</div>
        )}

        {success && (
          <div className="visit-success">{success}</div>
        )}

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-button"
            disabled={loading}
          >
            <Save size={18} />
            {loading ? "Saving..." : "Save Medical Visit"}
          </button>
        </div>

      </form>
    </div>
  );
}