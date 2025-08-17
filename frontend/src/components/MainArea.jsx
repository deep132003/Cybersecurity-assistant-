// src/components/MainArea.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const MainArea = () => {
  return (
    <div className="ml-64 min-h-screen p-6 bg-gray-100">
      <Outlet />
    </div>
  );
};

export default MainArea;
