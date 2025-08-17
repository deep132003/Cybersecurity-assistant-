import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PasswordChecker from "./pages/PasswordChecker";
import EncryptDecrypt from "./pages/EncryptDecrypt";
import SuspiciousMonitor from "./pages/SuspiciousMonitor";
import PhishingDetector from "./pages/PhishingDetector";
import DarkWebCheck from "./pages/DarkWebCheck";

const Shell = ({ children }) => (
  <div style={{ minHeight: "100vh", background: "#f6f7fb" }}>
    <header style={{
      background: "#111827", color: "#fff", padding: "14px 20px",
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <div style={{ fontWeight: 700 }}>🛡️ Cybersecurity Assistant</div>
      <nav style={{ display: "flex", gap: 14 }}>
        <Link to="/" style={{ color: "#a7f3d0", textDecoration: "none" }}>Dashboard</Link>
        <Link to="/password-checker" style={{ color: "#e5e7eb", textDecoration: "none" }}>Password</Link>
        <Link to="/encrypt-decrypt" style={{ color: "#e5e7eb", textDecoration: "none" }}>Encrypt</Link>
        <Link to="/phishing-detector" style={{ color: "#e5e7eb", textDecoration: "none" }}>Phishing</Link>
        <Link to="/darkweb-check" style={{ color: "#e5e7eb", textDecoration: "none" }}>Dark Web</Link>
        <Link to="/suspicious-monitor" style={{ color: "#fca5a5", textDecoration: "none" }}>Live Monitor</Link>
      </nav>
    </header>
    <main style={{ padding: 20, maxWidth: 1100, margin: "0 auto" }}>{children}</main>
    <footer style={{ textAlign: "center", padding: 18, color: "#6b7280" }}>
      © {new Date().getFullYear()} Cybersecurity Assistant — All rights reserved
    </footer>
  </div>
);

export default function App() {
  return (
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/password-checker" element={<PasswordChecker />} />
          <Route path="/encrypt-decrypt" element={<EncryptDecrypt />} />
          <Route path="/phishing-detector" element={<PhishingDetector />} />
          <Route path="/darkweb-check" element={<DarkWebCheck />} />
          <Route path="/suspicious-monitor" element={<SuspiciousMonitor />} />
        </Routes>
      </Shell>
    </Router>
  );
}
