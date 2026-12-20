
const express = require("express");

const app = express();

const studentRoutes = require("./routes/studentRoutes");
const errorHandler = require("./middleware/errorHandler");

// Built-in middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Day 4 - MVC Student Management API");
});

// Student routes
app.use("/students", studentRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// Error handler (must come after routes)
app.use(errorHandler);

// Start server
app.listen(3000, () => {
    console.log("Day 4 server running on port 3000");
});
