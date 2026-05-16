//Register and Login API endpoints

const express = require('express');
const router  = express.Router(); //creates a mini router.
//instead of writing all routes in server.js
const bcrypt  = require('bcryptjs'); //Encrypt passwords
const jwt     = require('jsonwebtoken'); //JWT creates a secure login token.
const User    = require('../models/User'); //Imports your MongoDB User model

// POST /api/auth/register

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check all fields are present
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    } //400 bad request.json data

    // 2. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //regex checks if email valid
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email' });
    }

    // 3. Check password length
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // 4. Check if email already exists in database
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }

    // 5. Hash - encrypt the password, never store plain text
    //    bcrypt turns "mypassword" → "$2b$10$xYz" (unreadable)
    const hashedPassword = await bcrypt.hash(password, 10); //10 is salt number. higher than 10 more secure

    // 6. Save new user in MongoDB
    const newUser = new User({
      name:     name.trim(),
      email:    email.toLowerCase().trim(),
      password: hashedPassword
    });

    await newUser.save(); //save new user to mongodb

    // 7. Return success
    res.status(201).json({ message: 'Account created successfully! Please login.' });
// resource created success
  } catch (error) {
    console.log('Register error:', error.message);
    res.status(500).json({ message: 'Server error. Please try again.' });
  } //500 srver error
});

// POST /api/auth/login

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check fields are present
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // 2. Find user by email in database
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'No account found with this email' });
    }

    // 3. Compare entered password with stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' });
    }

    // 4. Create a JWT token
    //    This token proves the user is logged in.
    const token = jwt.sign( //creates secure login token
      { userId: user._id },        // data inside the token
      process.env.JWT_SECRET,      // secret key to sign it
      { expiresIn: '7d' }          // expires in 7 days
    );

    // 5. Send token + user info back to frontend
    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.log('Login error:', error.message);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// GET /api/auth/me
// Returns logged-in user's info 
router.get('/me', async (req, res) => { //currently logged in
  try {
    // Get token from request header
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Not logged in' });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user in DB
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user }); //sends loggedin user info

  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
});


module.exports = router; //now it can be used everywhere 
