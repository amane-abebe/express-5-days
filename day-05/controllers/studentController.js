
const studentService = require("../services/studentService");

// Validate name and age
const validateStudent = (name, age) => {
    return (
        typeof name === "string" &&
        name.trim() !== "" &&
        Number.isInteger(Number(age)) &&
        Number(age) > 0
    );
};

// GET all students
const getStudents = (req, res) => {
    const students = studentService.getAllStudents();

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
};

// GET one student
const getStudent = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        const error = new Error("Invalid student ID");
        error.status = 400;
        return next(error);
    }

    const student = studentService.getStudentById(id);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        data: student
    });
};

// POST create student
const addStudent = (req, res, next) => {
    const { name, age } = req.body;

    if (!validateStudent(name, age)) {
        const error = new Error("Valid name and positive age are required");
        error.status = 400;
        return next(error);
    }

    const student = studentService.createStudent(
        name.trim(),
        Number(age)
    );

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: student
    });
};

// PUT replace student
const editStudent = (req, res, next) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if (!Number.isInteger(id) || id < 1) {
        const error = new Error("Invalid student ID");
        error.status = 400;
        return next(error);
    }

    if (!validateStudent(name, age)) {
        const error = new Error("Valid name and positive age are required");
        error.status = 400;
        return next(error);
    }

    const student = studentService.replaceStudent(
        id,
        name.trim(),
        Number(age)
    );

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: "Student replaced successfully",
        data: student
    });
};

// PATCH update selected fields
const patchStudent = (req, res, next) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if (!Number.isInteger(id) || id < 1) {
        const error = new Error("Invalid student ID");
        error.status = 400;
        return next(error);
    }

    const updates = {};

    if (name !== undefined) {
        if (typeof name !== "string" || name.trim() === "") {
            const error = new Error("Name must be valid text");
            error.status = 400;
            return next(error);
        }

        updates.name = name.trim();
    }

    if (age !== undefined) {
        if (!Number.isInteger(Number(age)) || Number(age) < 1) {
            const error = new Error("Age must be a positive number");
            error.status = 400;
            return next(error);
        }

        updates.age = Number(age);
    }

    if (Object.keys(updates).length === 0) {
        const error = new Error("Provide at least one field to update");
        error.status = 400;
        return next(error);
    }

    const student = studentService.updateStudent(id, updates);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });
};

// DELETE student
const removeStudent = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        const error = new Error("Invalid student ID");
        error.status = 400;
        return next(error);
    }

    const student = studentService.deleteStudent(id);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: student
    });
};

module.exports = {
    getStudents,
    getStudent,
    addStudent,
    editStudent,
    patchStudent,
    removeStudent
};
