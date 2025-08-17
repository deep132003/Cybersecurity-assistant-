import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";

export default function EncryptDecrypt() {
  const [key, setKey] = useState("");
  const [plain, setPlain] = useState("");
  const [cipher, setCipher] = useState("");
  const [encOut, setEncOut] = useState("");
  const [decOut, setDecOut] = useState("");
  const [loadingKey, setLoadingKey] = useState(false);

  const fetchKey = async () => {
    setLoadingKey(true);
    try {
      const res = await fetch(`${API}/generate-key`);
      const data = await res.json();
      setKey(data.key || "");
    } catch {
      // noop
    } finally {
      setLoadingKey(false);
    }
  };

  useEffect(() => { fetchKey(); }, []);

  const encrypt = async () => {
    setEncOut("");
    try {
      const res = await fetch(`${API}/encrypt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: plain, key }),
      });
      const data = await res.json();
      setEncOut(data.encrypted_message || data.error || "Unknown error");
    } catch {
      setEncOut("Failed to reach backend.");
    }
  };

  const decrypt = async () => {
    setDecOut("");
    try {
      const res = await fetch(`${API}/decrypt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cipher, key }),
      });
      const data = await res.json();
      setDecOut(data.decrypted_message || data.error || "Unknown error");
    } catch {
      setDecOut("Failed to reach backend.");
    }
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ background: "#fff", borderRadius: 14, padding: 20, boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>🔑 Key</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Fernet key"
            style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }}
          />
          <button
            onClick={fetchKey}
            disabled={loadingKey}
            style={{ background: "#374151", color: "#fff", border: "none", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}
          >
            {loadingKey ? "Generating..." : "Generate"}
          </button>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 14, padding: 20, boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
        <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Encrypt</h3>
        <textarea
          rows={4}
          value={plain}
          onChange={(e) => setPlain(e.target.value)}
          placeholder="Enter plaintext…"
          style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e5e7eb", marginBottom: 10 }}
        />
        <button onClick={encrypt} style={{ background: "#111827", color: "#fff", border: "none", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}>
          Encrypt
        </button>
        {encOut && (
          <div style={{ marginTop: 10 }}>
            <div style={{ color: "#6b7280", marginBottom: 6 }}>Encrypted:</div>
            <textarea readOnly rows={3} value={encOut} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }} />
          </div>
        )}
      </div>

      <div style={{ background: "#fff", borderRadius: 14, padding: 20, boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
        <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Decrypt</h3>
        <textarea
          rows={4}
          value={cipher}
          onChange={(e) => setCipher(e.target.value)}
          placeholder="Paste ciphertext…"
          style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e5e7eb", marginBottom: 10 }}
        />
        <button onClick={decrypt} style={{ background: "#111827", color: "#fff", border: "none", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}>
          Decrypt
        </button>
        {decOut && (
          <div style={{ marginTop: 10 }}>
            <div style={{ color: "#6b7280", marginBottom: 6 }}>Decrypted:</div>
            <textarea readOnly rows={3} value={decOut} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }} />
          </div>
        )}
      </div>
    </div>
  );
}
