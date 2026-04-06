import ApiError from "../utills/ApiError.js";

const errorHandler = (err, req, res, next) => {
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json(err.toJSON());
    }

    // handle mongoose validation errors
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map((e) => e.message);
        const apiError = new ApiError(400, "Validation failed", errors);
        return res.status(400).json(apiError.toJSON());
    }

    // handle mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue).join(", ");
        const apiError = new ApiError(409, `Duplicate value for: ${field}`);
        return res.status(409).json(apiError.toJSON());
    }

    // handle mongoose cast error (invalid ObjectId etc.)
    if (err.name === "CastError") {
        const apiError = new ApiError(400, `Invalid ${err.path}: ${err.value}`);
        return res.status(400).json(apiError.toJSON());
    }

    // fallback for unexpected errors
    console.error("Unhandled Error:", err);
    const apiError = new ApiError(500, "Internal Server Error");
    return res.status(500).json(apiError.toJSON());
};

export default errorHandler;
