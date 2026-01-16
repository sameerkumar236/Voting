import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
        unique:true
    }

},{timestamps:true})

export const Login = mongoose.model("Login",loginSchema);