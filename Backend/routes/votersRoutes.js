import express from "express";
import { Signup } from "../models/signup.models.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// GET all registered voters (Admin only)
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.json({ success: false, message: "Admin only" });

    const voters = await Signup.find({}, "-password");
    res.json(voters);

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Server error" });
  }
});

export default router;
