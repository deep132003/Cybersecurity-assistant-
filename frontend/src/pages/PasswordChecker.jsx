import React, { useState } from "react";
import api from "../api";

export default function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!password) return;
    setLoading(true);
    try {
      const res = await api.post("/check-password", { password });
      setResult(res.data);
    } catch (e) {
      setResult({ error: "Failed to check password." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>🔐 Password Strength Checker</h3>
      <div className="hr" />
      <input
        className="input"
        type="password"
        placeholder="Enter a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div style={{marginTop:10}}>
        <button className="btn primary" onClick={check} disabled={loading}>
          {loading ? "Checking..." : "Check Strength"}
        </button>
      </div>

      {result && (
        <div style={{marginTop:14}}>
          {"password_strength" in result && (
            <p>
              Strength: <b>{result.password_strength}</b>
            </p>
          )}
          {result.suggestions?.length > 0 && (
            <>
              <p className="muted">Suggestions:</p>
              <ul>
                {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </>
          )}
          {result.example_password && (
            <p className="hint">Example strong password: {result.example_password}</p>
          )}
          {result.error && <p style={{color:"var(--danger)"}}>{result.error}</p>}
        </div>
      )}
    </div>
  );
}

