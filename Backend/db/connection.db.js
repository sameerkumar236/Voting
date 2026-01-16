import mongoose from "mongoose";

const connectdb = async()=>{
 try {
    await mongoose.connect(
        "mongodb+srv://sameer:sam12345@cluster0.r80nrsj.mongodb.net/"
    )
    console.log("mongoDB is connected successfully");
 } catch (error) {
    console.log("mongodb is not connected",error)
 }
}

export default connectdb;