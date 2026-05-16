
//main file that starts backend


const express  = require('express'); //express i used to create the server and handle requests like login signup
const mongoose = require('mongoose'); //helps connect node js with mongodb database
const cors     = require('cors'); //cors midddleare allows frontend and backend to talk to each other 
require('dotenv').config(); //loads mongodb url

const app = express(); //server app created

//Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true //it allows auth data
}));

//express read JSON data from requests
app.use(express.json());

//Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅  MongoDB connected'))
  .catch((err) => console.log('❌  MongoDB error:', err.message));

//Routes
const authRoutes = require('./routes/authRoutes'); //imports auth routes like lgin signup
app.use('/api/auth', authRoutes); //path prefixing- all routes starts with /api/auth like /api/auth/login by just typing /login


app.get('/', (req, res) => { //route creating while opening url
  res.json({ message: '✅ Vi-Notes server is running!' });
});

//Start Server
const PORT = process.env.PORT || 5000; //using port from .env or default 5000 
app.listen(PORT, () => { //starting web server and accepting connections of client
  console.log(`🚀  Server running on http://localhost:${PORT}`);
});
