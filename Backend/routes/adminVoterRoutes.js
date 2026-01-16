import express from "express";
import { Signup } from "../models/signup.models.js";

const router = express.Router();

router.post("/reset-voters", async (req, res) => {
  try {
    await Signup.updateMany({}, { hasVoted: false });

    res.json({ success: true, message: "All voters reset successfully" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
});

export default router;
