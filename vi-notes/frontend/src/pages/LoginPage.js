// pages/LoginPage.js  —  Login form

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import './AuthPage.css';

function LoginPage() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState('');
  const [loading,  setLoading]  = useState(false); //Tracks if login request is in progress. Used to disable button + show "Logging in..."

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();  //stops browser from refreshing after form submit
    setError('');
    setSuccess('');  // removes previous error and success messsages

    if (!email.trim() || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true); // loading is completed. button becomes disabled 

    try {
      // Send POST request to backend: POST /api/auth/login
      const response = await API.post('/auth/login', { email, password }); // auth/login endpoint
      // Save token and user info in localStorage
      // localStorage keeps data even after browser refresh
      localStorage.setItem('token', response.data.token);  // saves authentication token
      localStorage.setItem('user',  JSON.stringify(response.data.user));  //stringify makes object to string
      //local storage only stores string
      setSuccess('Login successful! Taking you to dashboard...');

      // Go to dashboard after 1 second
      setTimeout(() => navigate('/dashboard'), 1000);

    } catch (err) { // runs if error 
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false); //loading stops
    }
  };

  return (
    //layout wrap
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <span className="logo-text">Vi-Notes</span>
          <p className="logo-sub">Authentic writing experience.</p>
        </div>

        <h2 className="auth-title">Welcome back</h2>

        {error   && <div className="msg error">{error}</div>}  {/*show error if error is not empty. conditional rendering*/}
        {success && <div className="msg success">{success}</div>}

        <form onSubmit={handleLogin}> {/*when submit it runs handle login*/}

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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>  {/*Disabled when loading = true*/}
            {loading ? 'Logging in...' : 'Login'}  {/*If loading → show "Logging in..." Else → show "Login"*/}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register here</Link> {/*nevigates to register page*/}
        </p>

      </div>
    </div>
  );
}

export default LoginPage;
