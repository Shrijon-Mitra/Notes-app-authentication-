// pages/Dashboard.js  —  Shown after successful login


import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const [user, setUser]       = useState(null);
  const navigate              = useNavigate();

  useEffect(() => {
    const token     = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (!token || !savedUser) {
      // Not logged in — send back to login
      navigate('/login');
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [navigate]);
//logout
  const handleLogout = () => {  // function runs when logout button is clicked
    // Remove everything from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // While checking localStorage, show nothing
  if (!user) return null;

  // Get first letter of name for avatar circle
  const initials = user.name.charAt(0).toUpperCase();

  return ( // everything inside ui 
    //outer structure of dashboard
    <div className="dash-page">
      <div className="dash-card">

        {/* Top bar */}
        <div className="dash-topbar">
          <div className="dash-brand">Vi-Notes</div>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* User info */}
        <div className="dash-profile">
          <div className="avatar">{initials}</div>  {/*display first letter*/}
          <div>
            <div className="dash-name">Welcome, {user.name}!</div>
            <div className="dash-email">{user.email}</div>
          </div>
        </div>

        {/* Status box */}
        <div className="dash-status">
          {/*<div className="status-dot"></div>*/}
          <span>You are logged in. Your session is active.</span>
        </div>

        {/* Info box */}
        <div className="dash-info">
          <h3>What is Vi-Notes?</h3>
          <p>
            Vi-Notes is a note making app, where you can write your daily basis notes.
           
          </p>
        </div>

        {/* Placeholder buttons */}
        <div className="dash-actions">
          <button className="btn-action">Start New Writing Session</button>
          <button className="btn-action outline">View My Reports</button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
