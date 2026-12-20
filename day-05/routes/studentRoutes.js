
const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

// GET all students
router.get("/", studentController.getStudents);

// GET one student
router.get("/:id", studentController.getStudent);

// POST create student
router.post("/", studentController.addStudent);

// PUT replace student
router.put("/:id", studentController.editStudent);

// PATCH update selected fields
router.patch("/:id", studentController.patchStudent);

// DELETE student
router.delete("/:id", studentController.removeStudent);

module.exports = router;
