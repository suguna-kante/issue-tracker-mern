import express from "express";
import {
  listIssues,
  getIssue,
  createIssue,
  updateIssue,
  deleteIssue,
} from "../controllers/issueController.js";
import { protect } from "../middleware/auth.js";
import commentRoutes from "./commentRoutes.js";

const router = express.Router();

router.use("/:issueId/comments", commentRoutes);

router.get("/", protect, listIssues);
router.post("/", protect, createIssue);
router.get("/:id", protect, getIssue);
router.put("/:id", protect, updateIssue);
router.delete("/:id", protect, deleteIssue);

export default router;
