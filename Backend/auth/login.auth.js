import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { Signup } from "../models/signup.models.js";

passport.use(
  new LocalStrategy(
    {
      usernameField: "name",      // 👈 ye important hai — same hona chahiye frontend / Postman ke field se
      passwordField: "password",
    },
    async (name, password, done) => {
      try {
        const user = await Signup.findOne({ name });
        if (!user) {
          return done(null, false, { message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return done(null, false, { message: "Invalid password" });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);