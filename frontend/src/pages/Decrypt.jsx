import React, { useState } from "react";
import api from "../api";

export default function Decrypt() {
  const [key, setKey] = useState("");
  const [cipher, setCipher] = useState("");
  const [plain, setPlain] = useState("");
  const [loading, setLoading] = useState(false);

  const decrypt = async () => {
    if (!key || !cipher) return;
    setLoading(true);
    try {
      const res = await api.post("/decrypt", { key, message: cipher });
      setPlain(res.data.decrypted_message || res.data.error || "");
    } catch {
      setPlain("Decryption error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>🔓 Decrypt Message (Fernet)</h3>
      <div className="hr" />

      <div className="row">
        <div>
          <label className="hint">Key</label>
          <input className="input" value={key} onChange={(e)=>setKey(e.target.value)} placeholder="Fernet key…" />
        </div>
        <div>
          <label className="hint">Ciphertext</label>
          <textarea className="textarea" value={cipher} onChange={(e)=>setCipher(e.target.value)} placeholder="Paste ciphertext…" />
        </div>
      </div>

      <div style={{marginTop:10}}>
        <button className="btn primary" onClick={decrypt} disabled={loading}>
          {loading ? "Decrypting..." : "Decrypt"}
        </button>
      </div>

      {plain && (
        <div style={{marginTop:14}}>
          <label className="hint">Result</label>
          <textarea className="textarea" readOnly value={plain} />
        </div>
      )}
    </div>
  );
}
