import express from "express";
import { listComments, createComment } from "../controllers/commentController.js";
import { protect } from "../middleware/auth.js";

// mergeParams lets this router read :issueId from the parent router (issueRoutes)
const router = express.Router({ mergeParams: true });

router.get("/", protect, listComments);
router.post("/", protect, createComment);

export default router;
