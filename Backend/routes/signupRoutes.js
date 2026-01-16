import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Signup } from "../models/signup.models.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, password, aadhar, phone, role } = req.body;

    const exists = await Signup.findOne({ email });
    if (exists)
      return res.json({ success: false, message: "User already exists" });

    const hashPass = await bcrypt.hash(password, 10);

    const newUser = await Signup.create({
      name,
      email,
      password: hashPass,
      aadhar,
      phone,
      role,
    });

    const token = jwt.sign(
      { id: newUser._id, email, role },
      "SECRET123",
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch (err) {
    res.json({ success: false });
  }
});

export default router;
