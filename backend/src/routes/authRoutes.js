import express from "express";
import passport from "passport";

import {
  register,
  login,
  authStatus,
  logout,
  setup2FA,
  verify2FA,
  reset2FA,
} from "../controllers/authController.js";

const router = express.Router();

// register
router.post("/register", register);

// login
router.post("/login", passport.authenticate("local"), login);

// auth status
router.get("/status", authStatus);

// logout
router.post("/logout", logout);

// 2FA routes
router.post("/2fa/setup", setup2FA);
router.post("/2fa/verify", verify2FA);
router.post("/2fa/reset", reset2FA);

export default router;