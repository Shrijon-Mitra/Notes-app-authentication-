
// api.js  —  Axios is set up here once, used everywhere
//            Because we set baseURL here, we never need to
//            type "http://localhost:5000" in every file.


import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Before every request, attach the token if the user is logged in
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
