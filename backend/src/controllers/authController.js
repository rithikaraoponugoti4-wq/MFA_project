import bcrypt from "bcryptjs";
import User from "../models/user.js";
import speakeasy from "speakeasy";
import qrcode from "qrcode";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword, isMfaActive: false });
        console.log("New User : ", newUser);
        await newUser.save(); 
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error registering user", message: error.message });
    }
};
export const login = async (req, res) => {
    console.log("The authenticated user is : ", req.user);
    const token = jwt.sign(
  { id: req.user._id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

res.status(200).json({
  message: "User logged in successfully",
  username: req.user.username,
  isMfaActive: req.user.isMfaActive,
  token,
});
};
export const authStatus = async (req, res) => {
    if(req.user) {
        res.status(200).json({
            message: "User logged in successfully",
            username: req.user.username,
            isMfaActive: req.user.isMfaActive,

        });
    } else {
        res.status(401).json({ message: "Unauthorized user" });
    }
};
export const logout = async (req, res) => {
    if(req.user) res.status(401).json({ message: "Unauthorized user" });
    req.logout((err) => {
        if(err) res.status(400).json({ message: "User not logged in" });
        res.status(200).json({ message: "User logged out successfully" });
    });
};
export const setup2FA = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const tokenFromHeader = authHeader.split(" ")[1];

    const decoded = jwt.verify(tokenFromHeader, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    const secret = speakeasy.generateSecret({
      name: `MFA App (${user.username})`,
    });

    user.twoFactorSecret = secret.base32;
    await user.save();

    const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url);

    res.status(200).json({
      message: "2FA setup successful",
      qrCodeUrl,
      secret: secret.base32,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error setting up 2FA",
      message: error.message,
    });
  }
};
export const verify2FA = async (req, res) => {

  try {

    const authHeader = req.headers.authorization;

    const tokenFromHeader = authHeader.split(" ")[1];

    const decoded = jwt.verify(tokenFromHeader, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    const { token } = req.body;

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: "base32",
      token,
    });

    if (verified) {
      return res.status(200).json({
        message: "2FA verified successfully",
      });
    }

    res.status(400).json({
      message: "Invalid OTP",
    });

  } catch (error) {

    res.status(500).json({
      message: "Error verifying 2FA",
      error: error.message,
    });

  }

};
export const reset2FA = async (req, res) => {
  try {
    const { username, password } = req.body;

    // your code here

    res.json({ message: "2FA reset successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};