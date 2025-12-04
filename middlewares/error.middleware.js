const errorMiddleware = (err, req, res, next) => {
  try {
    let error = { ...err };
    error.message = err.message;
    console.error(err);

    // types of errors that can happen with MongoDB

    // 1. Mongoose Bad ObjectID
    if (err.name === "CastError") {
      error = new Error("Resource not found");
      error.statusCode = 404;
    }
    // 2. Mongoose duplicate key
    if (err.code === 11000) {
      error = new Error("Duplicate field value entered");
      error.statusCode = 400;
    }
    // 3. Mongoose validation error
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors).map((val) => val.message);
      error = new Error(message.join(", "));
      error.statusCode = 400;
    }

    res
      .status(error.statusCode || 500)
      .json({ success: false, error: error.message || "Server error" });
  } catch (err) {
    next(err);
  }
};

export default errorMiddleware;
