const API_URL = "https://localhost:7062/api";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface Doctor {
  id: number;
  fullName: string;
  username: string;
  specialization: string | null;
}

export interface LoginResponse {
  message: string;
  token: string;
  doctor: Doctor;
}

export async function login(
  credentials: LoginRequest
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/Auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Invalid username or password.");
  }

  return data;
}