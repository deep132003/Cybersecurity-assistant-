import React, { useState } from "react";
import api from "../api";

export default function DarkWebCheck() {
  const [email, setEmail] = useState("");
  const [resData, setResData] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!email) return;
    setLoading(true);
    try {
      const res = await api.post("/check-leak", { email });
      setResData(res.data);
    } catch {
      setResData({ error: "Unable to check email." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>🕵️ Dark Web Email Leak (Demo)</h3>
      <div className="hr" />

      <div className="row">
        <input className="input" type="email" placeholder="name@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button className="btn primary" onClick={check} disabled={loading}>
          {loading ? "Checking..." : "Check"}
        </button>
      </div>

      {resData && (
        <div style={{marginTop:14}}>
          <p style={{margin:0}}><b>{resData.message}</b></p>
          {resData.breaches?.length > 0 && (
            <>
              <div className="hr" />
              <ul>
                {resData.breaches.map((b, i)=>(<li key={i}>{b}</li>))}
              </ul>
            </>
          )}
          {resData.error && <p style={{color:"var(--danger)"}}>{resData.error}</p>}
        </div>
      )}
    </div>
  );
}


