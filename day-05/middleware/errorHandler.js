
const errorHandler = (err, req, res, next) => {
    const statusCode = err.status || 500;

    console.error(err.message);

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    });
};

module.exports = errorHandler;
