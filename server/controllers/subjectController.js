const mongoose = require("mongoose");
const Subject = require("../models/Subject");

// @desc    Get all subjects for the authenticated user
// @route   GET /api/subjects
const getSubjects = async (req, res, next) => {
  try {
    const subjects = await Subject.find({ userId: req.user.id }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: subjects.length,
      data: subjects,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new subject
// @route   POST /api/subjects
const createSubject = async (req, res, next) => {
  try {
    const { name, description = "", color = "#3b82f6" } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subject name is required.",
      });
    }

    const subject = await Subject.create({
      userId: req.user.id,
      name: name.trim(),
      description: description.trim(),
      color: color.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      data: subject,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You already have a subject with this name.",
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    next(error);
  }
};

// @desc    Update a subject
// @route   PUT /api/subjects/:id  &  PATCH /api/subjects/:id
const updateSubject = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid subject ID format" });
    }

    const { _id, userId, ...updates } = req.body;
    if (updates.name) updates.name = updates.name.trim();
    if (updates.description !== undefined) updates.description = updates.description.trim();

    const subject = await Subject.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: `Subject with ID '${req.params.id}' not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      data: subject,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You already have another subject with this name.",
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    next(error);
  }
};

// @desc    Delete a subject
// @route   DELETE /api/subjects/:id
const deleteSubject = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid subject ID format" });
    }

    const subject = await Subject.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: `Subject with ID '${req.params.id}' not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: `Subject '${subject.name}' deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
};
