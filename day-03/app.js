const express = require("express");

const app = express();
const PORT = 3000;

// 1. Built-in middleware
app.use(express.json());

// 2. Request logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 3. Temporary student data
let students = [
    { id: 1, name: "Abebe", age: 22 },
    { id: 2, name: "Hana", age: 21 }
];

// 4. Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Day 3 - Error Handling"
    });
});

// 5. Get all students
app.get("/students", (req, res) => {
    res.json({
        success: true,
        data: students
    });
});

// 6. Get one student by ID
app.get("/students/:id", (req, res, next) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        const error = new Error("Student not found");
        error.status = 404;

        return next(error);
    }

    res.json({
        success: true,
        data: student
    });
});

// 7. Create a student
app.post("/students", (req, res, next) => {
    const { name, age } = req.body;

    // Validate incoming data
    if (!name || age === undefined) {
        const error = new Error("Name and age are required");
        error.status = 400;

        return next(error);
    }

    if (typeof name !== "string" || name.trim() === "") {
        const error = new Error("Name must be valid text");
        error.status = 400;

        return next(error);
    }

    if (!Number.isInteger(Number(age)) || Number(age) < 1) {
        const error = new Error("Age must be a positive number");
        error.status = 400;

        return next(error);
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: name.trim(),
        age: Number(age)
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });
});

// 8. Handle unknown routes (404)
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.method} ${req.url}`);
    error.status = 404;

    next(error);
});

// 9. Central error-handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.status || 500;

    console.error("Error:", err.message);

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

// 10. Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});