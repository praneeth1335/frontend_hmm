import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Statistics from "./pages/Statistics";
import Messages from "./pages/Messages";
import ExportData from "./pages/ExportData";
import Milestones from "./pages/Milestones";
import { authService } from "./services/authService";

const PrivateRoute = ({ children }) => {
  const couple = authService.getCurrentCouple(); // Changed from getCurrentUser()
  return couple ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#363636",
              color: "#fff",
            },
            success: {
              style: {
                background: "#10B981",
              },
            },
            error: {
              style: {
                background: "#EF4444",
              },
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="stats" element={<Statistics />} />
            <Route path="messages" element={<Messages />} />
            <Route path="export" element={<ExportData />} />
            <Route path="milestones" element={<Milestones />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
