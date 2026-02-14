import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true },
  password: { type: String },
  isGuest: { type: Boolean, default: false },
});

export default mongoose.model("User", userSchema);
