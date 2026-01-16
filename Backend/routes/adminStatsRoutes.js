import express from "express";
import Candidate from "../models/candidate.models.js";
import { Signup } from "../models/signup.models.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const totalVoters = await Signup.countDocuments();
    const totalCandidates = await Candidate.countDocuments();
    const totalVotes = await Candidate.aggregate([
      { $group: { _id: null, votes: { $sum: "$votes" } } }
    ]);

    res.json({
      success: true,
      totalVoters,
      totalCandidates,
      totalVotes: totalVotes[0]?.votes || 0
    });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
});

export default router;