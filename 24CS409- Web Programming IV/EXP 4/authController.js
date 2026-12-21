import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
const publicUser = (user) => ({ id: user._id, username: user.username, email: user.email });

export async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!username?.trim() || username.trim().length < 2 || !emailPattern.test(email || "") ||
      !strongPasswordPattern.test(password || "")) {
      return res.status(400).json({ message: "Enter a name with at least 2 characters, valid email, and password with at least 8 characters including a letter and a number." });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }
    const user = await User.create({
      username: username.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12)
    });
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(201).json({ token, user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.json({ token, user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}

export async function currentUser(req, res, next) {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(401).json({ message: "Account not found. Please sign in again." });
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}
