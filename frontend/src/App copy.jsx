import { useState } from "react";
import Navbar from "./components/Navbar";
import PasswordChecker from "./components/PasswordChecker";
import EncryptDecrypt from "./components/EncryptDecrypt";
import SuspiciousMonitor from "./components/SuspiciousMonitor";

function App() {
  const [activeTool, setActiveTool] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <Navbar setActiveTool={setActiveTool} />

      {/* Main Content */}
      <div className="p-6">
        {activeTool === "dashboard" && <SuspiciousMonitor />}
        {activeTool === "password" && <PasswordChecker />}
        {activeTool === "encrypt" && <EncryptDecrypt />}
      </div>
    </div>
  );
}

export default App;
