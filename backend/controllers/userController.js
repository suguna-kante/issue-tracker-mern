import User from "../models/User.js";

// GET /api/users - lightweight list used to populate "assignee" dropdowns
export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("name email role").sort({ name: 1 });
    res.json({ users });
  } catch (err) {
    next(err);
  }
};
