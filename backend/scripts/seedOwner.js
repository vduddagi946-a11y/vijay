import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { MONGO_URI, OWNER_EMAIL } from "../config.js";
async function seed() {
  await mongoose.connect(MONGO_URI);
  const exists = await User.findOne({ email: OWNER_EMAIL });
  if (exists) {
    console.log("Owner already exists");
    process.exit(0);
  }
  const hashed = await bcrypt.hash("changeme123", 10);
  const owner = await User.create({ name: "Owner", email: OWNER_EMAIL, password: hashed, role: "owner" });
  console.log("Owner created:", owner.email);
  process.exit(0);
}
seed().catch(err => { console.error(err); process.exit(1); });
