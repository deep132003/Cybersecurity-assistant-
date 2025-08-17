import React, { useState } from "react";
import api from "../api";

export default function PhishingDetector() {
  const [url, setUrl] = useState("");
  const [resData, setResData] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkUrl = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await api.post("/check-url", { url });
      setResData(res.data);
    } catch {
      setResData({ status: "Error", error: "Unable to check URL" });
    } finally {
      setLoading(false);
    }
  };

  const severityTag = () => {
    if (!resData?.status) return null;
    if (resData.status.startsWith("🚨")) return <span className="tag high">High</span>;
    if (resData.status.startsWith("⚠️")) return <span className="tag mid">Medium</span>;
    return <span className="tag low">Low</span>;
  };

  return (
    <div className="card">
      <h3>🔍 Phishing URL Detector</h3>
      <div className="hr" />

      <div className="row">
        <input className="input" placeholder="Enter URL (example.com)" value={url} onChange={(e)=>setUrl(e.target.value)} />
        <button className="btn primary" onClick={checkUrl} disabled={loading}>
          {loading ? "Checking..." : "Analyze"}
        </button>
      </div>

      {resData && (
        <div style={{marginTop:14}}>
          <p style={{margin:0}}>
            {severityTag()} <b style={{marginLeft:8}}>{resData.status}</b>
          </p>
          <div className="hr" />
          <div className="grid">
            <div><span className="hint">Domain:</span><br/>{resData.registered_domain}</div>
            <div><span className="hint">Subdomain:</span><br/>{resData.subdomain}</div>
            <div><span className="hint">TLD:</span><br/>{resData.tld}</div>
            <div><span className="hint">IP:</span><br/>{resData.ip_address}</div>
            <div><span className="hint">Country:</span><br/>{resData.hosting_country}</div>
          </div>
          {resData.risk_keywords_found?.length > 0 && (
            <>
              <div className="hr" />
              <p className="muted">Keywords found:</p>
              <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                {resData.risk_keywords_found.map((k, i)=>(
                  <span key={i} className="tag mid">{k}</span>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
