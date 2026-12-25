import {
  Users,
  ClipboardList,
  FileText,
  LayoutDashboard,
  UserPlus,
  LogOut,
  Stethoscope,
  CalendarDays,
  History
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { getVisits } from "../services/visits";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const doctor = JSON.parse(
    localStorage.getItem("doctor") || "{}"
  );

  const [totalVisits, setTotalVisits] = useState(0);
  const [totalPatients, setTotalPatients] = useState(0);
  const [todayVisits, setTodayVisits] = useState(0);
  const [totalPrescriptions, setTotalPrescriptions] = useState(0);
  const [dashboardError, setDashboardError] = useState("");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("doctor");
    navigate("/");
  }

  useEffect(() => {
    async function loadDashboard() {
      try {
        const visits = await getVisits();

        setTotalVisits(visits.length);

        const uniquePatients = new Set(
          visits.map((visit) => visit.patient.id)
        );

        setTotalPatients(uniquePatients.size);

        const prescriptionsCount = visits.reduce(
          (total, visit) => total + visit.prescription.length,
          0
        );

        setTotalPrescriptions(prescriptionsCount);

        const today = new Date().toDateString();

        const todayCount = visits.filter(
          (visit) =>
            new Date(visit.visitDate).toDateString() === today
        ).length;

        setTodayVisits(todayCount);

      } catch (error) {
  console.error("Dashboard API Error:", error);

  setDashboardError(
    error instanceof Error ? error.message : "Unknown error"
  );
}
    }

    loadDashboard();
  }, []);

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <div className="sidebar-brand">
          <Stethoscope size={28} />
          <h2>Clinic System</h2>
        </div>

        <nav>
          <a className="active">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a onClick={() => navigate("/visits")}>
            <Users size={19} />
            Patients
          </a>

          <a onClick={() => navigate("/visits")}>
            <ClipboardList size={19} />
            Medical Visits
          </a>

          <a onClick={() => navigate("/visits")}>
            <FileText size={19} />
            Prescriptions
          </a>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back to your clinic workspace.</p>
          </div>

          <div className="doctor-profile">
            <div className="doctor-avatar">
              {doctor.fullName?.charAt(0) || "D"}
            </div>

            <div>
              <strong>{doctor.fullName || "Doctor"}</strong>
              <span>{doctor.specialization || "Medical Doctor"}</span>
            </div>
          </div>
        </header>

        <section className="welcome-card">
          <div>
            <h2>Good to see you, {doctor.fullName || "Doctor"}!</h2>
            <p>
              Manage your patients, medical visits and prescriptions
              from one place.
            </p>
          </div>

          <Stethoscope size={75} />
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon green">
              <Users size={25} />
            </div>
            <h3>Total Patients</h3>
            <p>{totalPatients}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <ClipboardList size={25} />
            </div>
            <h3>Total Visits</h3>
            <p>{totalVisits}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <FileText size={25} />
            </div>
            <h3>Prescriptions</h3>
            <p>{totalPrescriptions}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <CalendarDays size={25} />
            </div>
            <h3>Today's Visits</h3>
            <p>{todayVisits}</p>
          </div>

        </section>
        {dashboardError && (
  <div style={{ color: "red", padding: "15px" }}>
    {dashboardError}
  </div>
)}

        <section className="quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-card">
            <UserPlus size={28} />

            <div>
              <h3>New Medical Visit</h3>
              <p>Register a patient and create a medical visit.</p>
            </div>

            <button onClick={() => navigate("/new-visit")}>
              Create Visit
            </button>
          </div>

          <div className="action-card">
            <History size={28} />

            <div>
              <h3>Visit History</h3>
              <p>View all your previous medical visits.</p>
            </div>

            <button onClick={() => navigate("/visits")}>
              View History
            </button>
          </div>

        </section>

      </main>
    </div>
  );
}