
// App.js  —  Sets up all page routes for the app


import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import RegisterPage from './pages/RegisterPage';
import LoginPage    from './pages/LoginPage';
import Dashboard    from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default page is login */}
        <Route path="/"           element={<Navigate to="/login" />} />
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/register"   element={<RegisterPage />} />
        <Route path="/dashboard"  element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
