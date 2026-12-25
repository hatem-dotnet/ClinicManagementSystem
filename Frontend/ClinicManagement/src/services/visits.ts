export interface Prescription {
  id: number;
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string | null;
}

export interface Patient {
  id: number;
  fullName: string;
  age: number;
  address: string | null;
}

export interface Visit {
  id: number;
  visitDate: string;
  patient: Patient;
  complaint: string;
  diagnosis: string;
  notes: string | null;
  prescription: Prescription[];
}

export async function getVisits(): Promise<Visit[]> {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("JWT token is missing. Please login again.");
  }

  const response = await fetch("https://localhost:7062/api/Visits", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} - ${responseText}`
    );
  }

  return JSON.parse(responseText) as Visit[];
}

export async function getVisitById(id: number): Promise<Visit> {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login again.");
  }

  const response = await fetch(
    `https://localhost:7062/api/Visits/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to load visit. Status: ${response.status}`);
  }

  return await response.json();
}