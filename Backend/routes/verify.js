import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", (req, res) => {
  const token = req.headers["authorization"];
  if (!token) return res.json({ valid: false });

  try {
    const decode = jwt.verify(token, "SECRET123");
    res.json({ valid: true, user: decode });
  } catch {
    res.json({ valid: false });
  }
});

export default router;
