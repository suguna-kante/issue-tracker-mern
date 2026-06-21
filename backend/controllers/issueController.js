import Issue from "../models/Issue.js";
import Comment from "../models/Comment.js";

const POPULATE_FIELDS = [
  { path: "reporter", select: "name email" },
  { path: "assignee", select: "name email" },
];

// GET /api/issues?status=open&priority=high&assignee=<id>&search=text
export const listIssues = async (req, res, next) => {
  try {
    const { status, priority, assignee, search } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignee) filter.assignee = assignee;
    if (search) filter.$text = { $search: search };

    const issues = await Issue.find(filter)
      .populate(POPULATE_FIELDS)
      .sort({ createdAt: -1 });

    res.json({ issues, count: issues.length });
  } catch (err) {
    next(err);
  }
};

// GET /api/issues/:id
export const getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id).populate(POPULATE_FIELDS);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }
    res.json({ issue });
  } catch (err) {
    next(err);
  }
};

// POST /api/issues
export const createIssue = async (req, res, next) => {
  try {
    const { title, description, priority, assignee } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const issue = await Issue.create({
      title,
      description,
      priority,
      assignee: assignee || null,
      reporter: req.user._id,
    });

    const populated = await issue.populate(POPULATE_FIELDS);
    res.status(201).json({ issue: populated });
  } catch (err) {
    next(err);
  }
};

// PUT /api/issues/:id - update fields, change status, reassign, etc.
export const updateIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const isOwnerOrAdmin =
      issue.reporter.toString() === req.user._id.toString() || req.user.role === "admin";
    const isAssignee = issue.assignee && issue.assignee.toString() === req.user._id.toString();

    // Reporters/admins can edit everything; an assignee may only update status
    if (!isOwnerOrAdmin && !isAssignee) {
      return res.status(403).json({ message: "You do not have permission to edit this issue" });
    }

    const allowedFields = isOwnerOrAdmin
      ? ["title", "description", "status", "priority", "assignee"]
      : ["status"];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) issue[field] = req.body[field];
    });

    await issue.save();
    const populated = await issue.populate(POPULATE_FIELDS);
    res.json({ issue: populated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/issues/:id
export const deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const isOwnerOrAdmin =
      issue.reporter.toString() === req.user._id.toString() || req.user.role === "admin";
    if (!isOwnerOrAdmin) {
      return res.status(403).json({ message: "You do not have permission to delete this issue" });
    }

    await Comment.deleteMany({ issue: issue._id });
    await issue.deleteOne();
    res.json({ message: "Issue deleted" });
  } catch (err) {
    next(err);
  }
};
