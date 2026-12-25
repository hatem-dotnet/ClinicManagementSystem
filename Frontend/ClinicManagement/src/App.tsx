import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import NewVisit from "./pages/NewVisit";
import VisitHistory from "./pages/VisitHistory";
import VisitDetails from "./pages/VisitDetails";
function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }

          
        />

        <Route
  path="/new-visit"
  element={
    <ProtectedRoute>
      <NewVisit />
    </ProtectedRoute>
  }
/>
<Route
  path="/visits"
  element={
    <ProtectedRoute>
      <VisitHistory />
    </ProtectedRoute>
  }
/>
<Route
  path="/visits/:id"
  element={
    <ProtectedRoute>
      <VisitDetails />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;