import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  Plus,
  CalendarDays,
  UserRound,
  FileText,
} from "lucide-react";

import { getVisits, type Visit } from "../services/visits";
import "./VisitHistory.css";

function VisitHistory() {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function loadVisits() {
      try {
        const data = await getVisits();
        setVisits(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadVisits();
  }, []);

  const filteredVisits = visits.filter((visit) => {
    const searchText = search.toLowerCase();

    return (
      visit.patient.fullName.toLowerCase().includes(searchText) ||
      visit.diagnosis.toLowerCase().includes(searchText) ||
      visit.complaint.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="history-page">
      <header className="history-header">
        <div>
          <h1>Medical Visits</h1>
          <p>View and manage your patients' medical visits.</p>
        </div>

        <button
          className="new-visit-btn"
          onClick={() => navigate("/new-visit")}
        >
          <Plus size={18} />
          New Visit
        </button>
      </header>

      <div className="history-stats">
        <div className="history-stat-card">
          <FileText size={24} />
          <div>
            <span>Total Visits</span>
            <strong>{visits.length}</strong>
          </div>
        </div>

        <div className="history-stat-card">
          <UserRound size={24} />
          <div>
            <span>Patients</span>
            <strong>
              {new Set(visits.map((visit) => visit.patient.id)).size}
            </strong>
          </div>
        </div>

        <div className="history-stat-card">
          <CalendarDays size={24} />
          <div>
            <span>Today's Visits</span>
            <strong>
              {
                visits.filter(
                  (visit) =>
                    new Date(visit.visitDate).toDateString() ===
                    new Date().toDateString()
                ).length
              }
            </strong>
          </div>
        </div>
      </div>

      <div className="history-content">
        <div className="history-toolbar">
          <h2>Visit Records</h2>

          <div className="history-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by patient, diagnosis..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="history-message">Loading visits...</div>
        ) : error ? (
          <div className="history-message error">{error}</div>
        ) : filteredVisits.length === 0 ? (
          <div className="history-message">No medical visits found.</div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Visit Date</th>
                  <th>Complaint</th>
                  <th>Diagnosis</th>
                  <th>Medicines</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredVisits.map((visit) => (
                  <tr key={visit.id}>
                    <td className="patient-cell">
                      <div className="patient-avatar">
                        {visit.patient.fullName.charAt(0).toUpperCase()}
                      </div>
                      <strong>{visit.patient.fullName}</strong>
                    </td>

                    <td>{visit.patient.age}</td>

                    <td>
                      {new Date(visit.visitDate).toLocaleDateString()}
                    </td>

                    <td>{visit.complaint}</td>

                    <td>
                      <span className="diagnosis-badge">
                        {visit.diagnosis}
                      </span>
                    </td>

                    <td>{visit.prescription.length}</td>

                    <td>
                      <button
                        className="view-visit-btn"
                        title="View visit details"
                        onClick={() => navigate(`/visits/${visit.id}`)}
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default VisitHistory;