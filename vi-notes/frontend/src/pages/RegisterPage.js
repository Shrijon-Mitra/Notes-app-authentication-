// pages/RegisterPage.js  —  Register form

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import './AuthPage.css';

function RegisterPage() {
  // Store what user types in the form
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');

  // For showing messages to the user
  const [error,   setError]   = useState('');   // red message
  const [success, setSuccess] = useState('');   // green message
  const [loading, setLoading] = useState(false); // disable button while waiting

  const navigate = useNavigate();

  // Runs when user clicks Register button
  const handleRegister = async (e) => {
    e.preventDefault(); // stop page from refreshing
    setError('');
    setSuccess('');

    // Frontend validation (check before sending to server
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true); // show "Please wait..."

    try {
      // Send POST request to backend: POST /api/auth/register
      const response = await API.post('/auth/register', { name, email, password });

      setSuccess(response.data.message);

      // Resets all input fields
      setName('');
      setEmail('');
      setPassword('');

      // Go to login page after 2 seconds
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) { //Runs if api fails
      // If backend sends back an error, show it
      setError(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false); // always re-enable button
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo / Brand */}
        <div className="auth-logo">
          <span className="logo-text">Vi-Notes</span>
          <p className="logo-sub">Authentic writing, verified.</p>
        </div>

        <h2 className="auth-title">Create an account</h2>

        {/* Error message (red) */}
        {error && <div className="msg error">{error}</div>}

        {/* Success message (green) */}
        {success && <div className="msg success">{success}</div>}

        <form onSubmit={handleRegister}>

          <div className="field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}> {/* Disabled when loading = true */}
            {loading ? 'Creating account...' : 'Register'}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login here</Link> {/*Navigates to login page*/}
        </p>

      </div>
    </div>
  );
}

export default RegisterPage;
