import "dotenv/config";

import bcrypt from "bcryptjs";
import { connectDB } from "../src/lib/mongodb.js";
import Admin from "../src/models/admin.js";

async function createAdmin() {
  await connectDB();

  const existingAdmin = await Admin.findOne({
    email: "justdunnimi@gmail.com"
  });

  if (existingAdmin) {
    console.log("Admin already exists");
    process.exit();
  }

  const password = process.env.ADMINPASS;

  if (!password) {
    throw new Error("ADMINPASS not set in .env");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await Admin.create({
    email: "justdunnimi@gmail.com",
    password: hashedPassword,
    role: "admin"
  });

  console.log("Admin created successfully");
  process.exit();
}

createAdmin();
