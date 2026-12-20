const studentService = require("../services/studentService");

const getStudents = (req, res) => {
    const students = studentService.getAllStudents();

    res.json({
        success: true,
        data: students
    });
};

const getStudent = (req, res, next) => {
    const id = Number(req.params.id);

    const student = studentService.getStudentById(id);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.json({
        success: true,
        data: student
    });
};

const addStudent = (req, res, next) => {
    const { name, age } = req.body;

    if (typeof name !== "string"  !name.trim() 
        !Number.isInteger(Number(age)) || Number(age) < 1) {
        const error = new Error("Valid name and age are required");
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

const editStudent = (req, res, next) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if  (name?.trim() === "" || age === null) {
        const error = new Error("Valid name and age are required");
        error.status = 400;
        return next(error);
    }

    const student = studentService.updateStudent(
        id,
        name.trim(),
        Number(age)
    );

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.json({
        success: true,
        message: "Student updated successfully",
        data: student
    });
};

const removeStudent = (req, res, next) => {
    const id = Number(req.params.id);

    const student = studentService.deleteStudent(id);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;
        return next(error);
    }

    res.json({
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
    removeStudent
};