import User from "../models/User.js";
import bcrypt from "bcryptjs";

// REGISTER NEW USER
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, email, password: hashed });
    res.status(201).json({ message: "✅ Registration successful", user: newUser });
  } catch (err) {
    res.status(500).json({ message: "❌ Error registering user", error: err.message });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "✅ Login successful", user });
  } catch (err) {
    res.status(500).json({ message: "❌ Login error", error: err.message });
  }
};

// GUEST EXPLORE
export const exploreAsGuest = async (req, res) => {
  try {
    const guest = await User.create({
      username: "GuestUser",
      email: `guest-${Date.now()}@plantpal.com`,
      isGuest: true,
    });
    res.json({ message: "🌿 Exploring as Guest", user: guest });
  } catch (err) {
    res.status(500).json({ message: "❌ Guest access error", error: err.message });
  }
};
