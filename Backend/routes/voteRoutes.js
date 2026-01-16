import express from "express";
import Candidate from "../models/candidate.models.js";
import { Signup } from "../models/signup.models.js"; // user model

const router = express.Router();

// ===============================
//      VOTE ROUTE (NO JWT)
// ===============================
router.post("/", async (req, res) => {
  try {
    const { candidateId, aadhar } = req.body;

    // Aadhar required
    if (!aadhar)
      return res.json({ success: false, message: "Aadhar number missing" });

    // Find user by aadhar
    const user = await Signup.findOne({ aadhar });

    if (!user)
      return res.json({ success: false, message: "Invalid Aadhar Number" });

    // Check if already voted
    if (user.hasVoted)
      return res.json({ success: false, message: "You already voted!" });

    // Find candidate
    const candidate = await Candidate.findById(candidateId);
    if (!candidate)
      return res.json({ success: false, message: "Candidate not found" });

    // Increase vote
    candidate.votes += 1;
    await candidate.save();

    // Mark user as voted
    user.hasVoted = true;
    await user.save();

    res.json({ success: true, message: "Vote submitted successfully" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Server error" });
  }
});

export default router;
