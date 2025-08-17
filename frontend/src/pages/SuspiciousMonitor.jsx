import React, { useEffect, useState, useRef } from "react";
import api from "../api";

export default function SuspiciousMonitor() {
  const [items, setItems] = useState([]);
  const [since, setSince] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/suspicious-activities");
        setItems(res.data.items || []);
        setSince(res.data.generated_at || null);
      } catch {
        // silently ignore for demo
      }
    };
    load();
    timerRef.current = setInterval(load, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const badge = (sev) => {
    const s = String(sev || "").toLowerCase();
    if (s.startsWith("high")) return <span className="tag high">High</span>;
    if (s.startsWith("medium")) return <span className="tag mid">Medium</span>;
    return <span className="tag low">Low</span>;
  };

  return (
    <div className="card">
      <h3>📡 Real-Time Suspicious Activity</h3>
      <div className="hint">Auto-refreshing every 5s {since ? `(since ${since})` : ""}</div>
      <div className="hr" />
      <div className="grid">
        {items.map((it) => (
          <div key={it.id} className="card" style={{borderStyle:"dashed"}}>
            <div style={{display:"flex", justifyContent:"space-between"}}>
              <div>
                <div style={{fontWeight:600}}>{it.title}</div>
                <div className="muted" style={{fontSize:13}}>{it.timestamp}</div>
              </div>
              {badge(it.severity)}
            </div>
            <div className="hr" />
            <div>{it.description}</div>
          </div>
        ))}
        {items.length === 0 && <div className="muted">No events right now.</div>}
      </div>
    </div>
  );
}

