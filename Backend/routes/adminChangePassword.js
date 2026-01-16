import express from "express";
import bcrypt from "bcryptjs";
import { Signup } from "../models/signup.models.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
  try {
    const { oldPass, newPass } = req.body;

    // Only admin allowed
    if (req.user.role !== "admin")
      return res.json({ success: false, message: "Access denied" });

    const admin = await Signup.findById(req.user.id);
    if (!admin) return res.json({ success: false, message: "Admin not found" });

    // Old password match check
    const match = await bcrypt.compare(oldPass, admin.password);
    if (!match) return res.json({ success: false, message: "Old password incorrect" });

    // NEW PASSWORD HASH
    const hashed = await bcrypt.hash(newPass, 10);

    admin.password = hashed;
    await admin.save();

    res.json({ success: true, message: "Password updated successfully!" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
});

export default router;