import express from "express";
import passport from "passport";
import cors from "cors";
import dotenv from "dotenv";

import connectdb from "./db/connection.db.js";
import "./auth/login.auth.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());


app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);


app.use(passport.initialize());


connectdb();


const LocalAuthMiddleware = passport.authenticate("local", {
  session: false,
});


import signupRoutes from "./routes/signupRoutes.js";
import loginRoutes from "./routes/loginRoutes.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";
import verifyRoute from "./routes/verify.js";
import adminStats from "./routes/adminStatsRoutes.js";
import votersRoutes from "./routes/votersRoutes.js";
import adminChangePass from "./routes/adminChangePassword.js";
import adminVoterRoutes from "./routes/adminVoterRoutes.js";


app.use("/api/signup", signupRoutes);
app.use("/api/login", LocalAuthMiddleware, loginRoutes);


app.use("/api/candidates", candidateRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/verify", verifyRoute);


app.use("/api/admin/stats", adminStats);
app.use("/api/admin/change-password", adminChangePass);
app.use("/api/admin", adminVoterRoutes);


app.use("/api/voters", votersRoutes);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});