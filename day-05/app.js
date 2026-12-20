
const express = require("express");

const app = express();
const PORT = 3000;

const studentRoutes = require("./routes/studentRoutes");
const errorHandler = require("./middleware/errorHandler");

// 1. Built-in middleware
app.use(express.json());

// 2. Request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 3. Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student Management REST API"
    });
});

// 4. Student routes
app.use("/students", studentRoutes);

// 5. Handle unknown routes
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// 6. Central error handler
app.use(errorHandler);

// 7. Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
