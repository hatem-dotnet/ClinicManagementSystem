# Clinic Management System

A full-stack web application designed to help doctors manage patient records, medical visits, diagnoses, and prescriptions through a simple and user-friendly interface.

## Features

- Secure doctor authentication using JWT.
- Doctor-specific access to medical records.
- Dashboard with statistics.
- Create and manage patient medical visits.
- Add multiple prescription items to each visit.
- View medical visit history.
- Search visits by patient name, diagnosis, or complaint.
- View detailed medical records.
- Print medical visit details and prescriptions.
- Responsive user interface.

## Technologies Used

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- JWT Authentication
- ASP.NET Core PasswordHasher

### Frontend
- React
- TypeScript
- Vite
- React Router
- Lucide React
- CSS

## Project Structure

```text
ClinicManagement/
│
├── Backend/
│   ├── Controllers/
│   ├── DTOs/
│   ├── Data/
│   ├── Models/
│   ├── Services/
│   └── Program.cs
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
│
├── Database/
│   └── ClinicManagementDB.sql
│
└── README.md
```

*Note: The folder names above describe the logical project structure. Adjust them if your actual repository uses different names.*

## Database Setup

The project uses Microsoft SQL Server.

1. Open SQL Server Management Studio (SSMS).
2. Open the script:

   `Database/ClinicManagementDB.sql`

3. Execute the script to create the database and its tables.
4. Make sure the database is created successfully.

The script creates the following tables:

- Doctors
- Patients
- MedicalVisits
- PrescriptionItems

It also creates the required foreign keys, constraints, and indexes.

## Backend Setup

### Requirements

- .NET SDK compatible with the backend project.
- SQL Server.
- Visual Studio or Visual Studio Code.

### Configuration

Update the connection string in `appsettings.json` to match your SQL Server instance.

Example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=ClinicManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

Configure the JWT settings using User Secrets or environment variables. Do not commit production secrets to GitHub.

### Run the Backend

Open a terminal in the backend project directory and execute:

```bash
dotnet restore
dotnet build
dotnet run
```

The API is configured to run at:

```text
https://localhost:7062
```

Swagger documentation is available at:

```text
https://localhost:7062/swagger
```

## Frontend Setup

### Requirements

- Node.js
- npm

### Install Dependencies

Open a terminal in the frontend project directory:

```bash
npm install
```

### Run the Frontend

```bash
npm run dev
```

The frontend is available at:

```text
http://localhost:5173
```

## Authentication

The application uses JWT-based authentication.

- Doctors must log in before accessing protected pages.
- API endpoints require a valid JWT token.
- Doctors can access only their own medical visits.

A development doctor account is created automatically by the database seeder when the database contains no doctors, according to the configured seeding logic.

For development environments, the default test credentials are:

```text
Username: doctor
Password: Doctor@123
```

**Important:** These credentials are for local testing only. Change or disable them before production deployment.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/Auth/login` | Authenticate a doctor |
| GET | `/api/Visits` | Get doctor's medical visits |
| GET | `/api/Visits/{id}` | Get visit details |
| POST | `/api/Visits` | Create a new medical visit |

All visit endpoints require JWT authentication and the Doctor role.

## Security

- JWT authentication protects private API endpoints.
- Passwords are stored as hashes, not plain text.
- Doctors can access only their own medical records.
- Sensitive configuration values should be stored outside source control.

## Notes

- The database script is provided in the `Database` directory.
- The backend and frontend must both be running to use the application.
- Update the API base URL in the frontend if the backend runs on a different address.
- Use test data only when evaluating the application.

## Author

**Hatem Mostafa Mohamed Abdel Hakim**

Full-Stack .NET Developer