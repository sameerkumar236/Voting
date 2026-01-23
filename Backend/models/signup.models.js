import mongoose from "mongoose";

const signupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  aadhar: {
    type: String,
    required: true,
    unique: true  
  },
  phone: {
    type: String,
    required: true,
    unique: true 
  },
  role: {
    type: String,
    default: "user"
  },
  hasVoted: {
     type: Boolean,
      default: false } 
      
}, { timestamps: true });

export const Signup = mongoose.model("Signup", signupSchema);