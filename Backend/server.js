import express from "express";
import passport from "passport";
import cors from "cors";
import bodyParser from "body-parser";
import connectdb from "./db/connection.db.js";
import "./auth/login.auth.js";

const app = express();
const port = 5000;

// CORS
app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true,
}));

app.use(bodyParser.json());

// DB
connectdb();

// Passport
app.use(passport.initialize());

// Local Strategy
const LocalAuthMiddleware = passport.authenticate("local", { session: false });

// Routes
import signupRoutes from "./routes/signupRoutes.js";
import loginRoutes from "./routes/loginRoutes.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";
import verifyRoute from "./routes/verify.js";
import adminStats from "./routes/adminStatsRoutes.js";
import votersRoutes from "./routes/votersRoutes.js";
import adminChangePass from "./routes/adminChangePassword.js";
import adminVoterRoutes from "./routes/adminVoterRoutes.js";

// Public Routes
app.use("/api/signup", signupRoutes);
app.use("/login", LocalAuthMiddleware, loginRoutes);

// Protected Routes
app.use("/api/candidates", candidateRoutes);
app.use("/api/vote", voteRoutes);

// JWT verify
app.use("/api/verify", verifyRoute);


app.use("/api/admin/stats", adminStats);


app.use("/api/voters", votersRoutes);


app.use("/api/admin/change-password", adminChangePass);

app.use("/api/admin", adminVoterRoutes);


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});