import Comment from "../models/Comment.js";
import Issue from "../models/Issue.js";

// GET /api/issues/:issueId/comments
export const listComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ issue: req.params.issueId })
      .populate({ path: "author", select: "name email" })
      .sort({ createdAt: 1 });

    res.json({ comments });
  } catch (err) {
    next(err);
  }
};

// POST /api/issues/:issueId/comments
export const createComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const issue = await Issue.findById(req.params.issueId);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const comment = await Comment.create({
      issue: issue._id,
      author: req.user._id,
      text,
    });

    const populated = await comment.populate({ path: "author", select: "name email" });
    res.status(201).json({ comment: populated });
  } catch (err) {
    next(err);
  }
};
