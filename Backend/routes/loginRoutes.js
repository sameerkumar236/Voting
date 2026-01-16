import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", (req, res) => {
  const user = req.user;

  // ⛔ If wrong username/password
  if (!user) {
    return res.json({
      success: false,
      message: "Invalid username or password",
    });
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    "SECRET123",
    { expiresIn: "7d" }
  );

  return res.json({
    success: true,
    token,
    user,
  });
});

export default router;
