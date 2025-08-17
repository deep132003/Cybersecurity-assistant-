import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import PasswordChecker from "./pages/PasswordChecker";
import Encrypt from "./pages/Encrypt";
import Decrypt from "./pages/Decrypt";
import PhishingDetector from "./pages/PhishingDetector";
import DarkWebCheck from "./pages/DarkWebCheck";
import SuspiciousMonitor from "./pages/SuspiciousMonitor";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/password-checker" element={<PasswordChecker />} />
          <Route path="/encrypt" element={<Encrypt />} />
          <Route path="/decrypt" element={<Decrypt />} />
          <Route path="/phishing-detector" element={<PhishingDetector />} />
          <Route path="/darkweb-check" element={<DarkWebCheck />} />
          <Route path="/suspicious-monitor" element={<SuspiciousMonitor />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
