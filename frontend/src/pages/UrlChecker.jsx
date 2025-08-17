import React, { useState } from "react";
import axios from "axios";

export default function UrlChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const checkUrl = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/check-url", { url });
      setResult(res.data);
    } catch {
      setResult({ error: "Error checking URL" });
    }
  };

  return (
    <div className="p-4 shadow-lg rounded-2xl bg-white">
      <h2 className="text-xl font-bold mb-2">🌐 Phishing URL Checker</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        className="border p-2 w-full rounded mb-2"
      />
      <button onClick={checkUrl} className="bg-purple-500 text-white px-4 py-2 rounded">
        Check URL
      </button>
      {result && <p className="mt-2">{result.safe ? "✅ Safe" : "⚠️ Suspicious"}</p>}
    </div>
  );
}
