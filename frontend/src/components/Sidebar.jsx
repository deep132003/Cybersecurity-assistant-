import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const link = ({ isActive }) =>
    isActive ? "active" : "";

  return (
    <aside className="sidebar">
      <div className="brand">🛡 Cybersecurity Assistant</div>

      <nav className="nav">
        <NavLink to="/" className={link}>🏠 Dashboard</NavLink>
        <NavLink to="/password-checker" className={link}>🔐 Password Checker</NavLink>
        <NavLink to="/encrypt" className={link}>🧩 Encrypt</NavLink>
        <NavLink to="/decrypt" className={link}>🔓 Decrypt</NavLink>
        <NavLink to="/phishing-detector" className={link}>🔍 Phishing Detector</NavLink>
        <NavLink to="/darkweb-check" className={link}>🕵️ Dark Web Check</NavLink>
        <NavLink to="/suspicious-monitor" className={link}>📡 Real-Time Monitor</NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;

