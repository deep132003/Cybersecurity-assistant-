import React, { useState } from "react";
import api from "../api";

export default function Encrypt() {
  const [key, setKey] = useState("");
  const [message, setMessage] = useState("");
  const [cipher, setCipher] = useState("");
  const [loading, setLoading] = useState(false);

  const generateKey = async () => {
    try {
      const res = await api.get("/generate-key");
      setKey(res.data.key || "");
    } catch {
      alert("Failed to generate key");
    }
  };

  const encrypt = async () => {
    if (!key || !message) return;
    setLoading(true);
    try {
      const res = await api.post("/encrypt", { key, message });
      setCipher(res.data.encrypted_message || res.data.error || "");
    } catch {
      setCipher("Encryption error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>🧩 Encrypt Message (Fernet)</h3>
      <div className="hr" />

      <div className="row">
        <div>
          <label className="hint">Key</label>
          <input className="input" value={key} onChange={(e)=>setKey(e.target.value)} placeholder="Fernet key…" />
          <button className="btn" style={{marginTop:8}} onClick={generateKey}>Generate Key</button>
        </div>
        <div>
          <label className="hint">Message</label>
          <textarea className="textarea" value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Type plain text…" />
        </div>
      </div>

      <div style={{marginTop:10}}>
        <button className="btn primary" onClick={encrypt} disabled={loading}>
          {loading ? "Encrypting..." : "Encrypt"}
        </button>
      </div>

      {cipher && (
        <div style={{marginTop:14}}>
          <label className="hint">Ciphertext</label>
          <textarea className="textarea" readOnly value={cipher} />
        </div>
      )}
    </div>
  );
}
