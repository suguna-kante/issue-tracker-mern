// Populates the database with a few sample users and issues so you have
// something to look at immediately after cloning the repo.
// Run with: npm run seed   (after setting up your .env)

import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Issue from "../models/Issue.js";
import Comment from "../models/Comment.js";
import mongoose from "mongoose";

dotenv.config();

const run = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), Issue.deleteMany({}), Comment.deleteMany({})]);

  const admin = await User.create({
    name: "Asha Admin",
    email: "admin@example.com",
    password: "password123",
    role: "admin",
  });

  const dev = await User.create({
    name: "Dev Patel",
    email: "dev@example.com",
    password: "password123",
    role: "developer",
  });

  const reporter = await User.create({
    name: "Riya Reporter",
    email: "reporter@example.com",
    password: "password123",
    role: "reporter",
  });

  const issue1 = await Issue.create({
    title: "Login button unresponsive on Safari",
    description: "Clicking the login button on Safari 17 does nothing. Works fine on Chrome.",
    status: "open",
    priority: "high",
    reporter: reporter._id,
    assignee: dev._id,
  });

  const issue2 = await Issue.create({
    title: "Dashboard chart renders blank for new users",
    description: "Users with zero issues see a blank chart instead of an empty state message.",
    status: "in-progress",
    priority: "medium",
    reporter: admin._id,
    assignee: dev._id,
  });

  await Comment.create({
    issue: issue1._id,
    author: dev._id,
    text: "Reproduced locally - looks like an event listener issue, investigating.",
  });

  console.log("Seed data created:");
  console.log("  admin@example.com / password123");
  console.log("  dev@example.com / password123");
  console.log("  reporter@example.com / password123");
  console.log(`  ${await Issue.countDocuments()} issues, ${await Comment.countDocuments()} comments`);

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
