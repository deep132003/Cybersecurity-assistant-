import React, { useState } from "react";
import axios from "axios";

export default function LeakChecker() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);

  const checkLeak = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/check-leak", { email });
      setResult(res.data);
    } catch {
      setResult({ error: "Error checking leaks" });
    }
  };

  return (
    <div className="p-4 shadow-lg rounded-2xl bg-white">
      <h2 className="text-xl font-bold mb-2">🕵 Data Leak Checker</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
        className="border p-2 w-full rounded mb-2"
      />
      <button onClick={checkLeak} className="bg-orange-500 text-white px-4 py-2 rounded">
        Check
      </button>
      {result && (
        <p className="mt-2">
          {result.leaked ? "⚠️ Leaked" : "✅ Safe"} ({result.breaches.join(", ") || "No breaches"})
        </p>
      )}
    </div>
  );
}
