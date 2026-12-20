
const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

router.get("/", studentController.getStudents);

router.get("/:id", studentController.getStudent);

router.post("/", studentController.addStudent);

router.put("/:id", studentController.editStudent);

router.delete("/:id", studentController.removeStudent);

module.exports = router;
