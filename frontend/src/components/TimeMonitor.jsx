// src/components/TimeMonitoring.jsx
import React, { useState, useEffect } from 'react';

const TimeMonitoring = () => {
  const [startTime] = useState(new Date());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setElapsed(Math.floor((now - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} min ${secs} sec`;
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Time Monitoring</h2>
      <p>Time spent on this session: <span className="font-mono text-blue-600">{formatTime(elapsed)}</span></p>
    </div>
  );
};

export default TimeMonitoring;

