
//how a User looks like in MongoDB


const mongoose = require('mongoose'); // mongoose is imported library to create schemas and models 

const userSchema = new mongoose.Schema( // blueprint is created like tablel structure in sql
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true                   // removes extra spaces
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,                // no duplicate emails
      lowercase: true,             
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6
    }
  },
  { timestamps: true }             // adds createdAt, updatedAt automatically
);

module.exports = mongoose.model('User', userSchema); //Creates a model named "User" using the schema
//exports it so you can use it in other files
