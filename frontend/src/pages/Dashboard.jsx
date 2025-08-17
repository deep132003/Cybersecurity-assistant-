import React from "react";
import { Link } from "react-router-dom";

const Card = ({ title, desc, to }) => (
  <div className="card">
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
      <h3 style={{margin:0}}>{title}</h3>
      <Link to={to} className="btn">Open</Link>
    </div>
    <div className="hr" />
    <p className="muted" style={{margin:0}}>{desc}</p>
  </div>
);

export default function Dashboard() {
  return (
    <>
      <h2 style={{marginTop:0}}>Dashboard</h2>
      <div className="grid cols-3">
        <Card title="Password Checker" desc="Check strength & get tips." to="/password-checker" />
        <Card title="Encrypt" desc="Encrypt text with a Fernet key." to="/encrypt" />
        <Card title="Decrypt" desc="Decrypt a Fernet ciphertext." to="/decrypt" />
        <Card title="Phishing Detector" desc="Analyze a URL for risks." to="/phishing-detector" />
        <Card title="Dark Web Check" desc="Check if email appears in demo breaches." to="/darkweb-check" />
        <Card title="Real-Time Monitor" desc="Live suspicious events stream." to="/suspicious-monitor" />
      </div>
    </>
  );
}
