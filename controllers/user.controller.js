import User from "../models/user.model.js";

export const getUsers = async (req, res, next) => {
  try {
    const allUsers = await User.find().select("-password").select("-email");
    res.status(200).json({
      success: true,
      data: allUsers,
    });
  } catch (err) {
    next(err);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id).select("-password"); // returns a user without a password property
    if (!user) {
      const error = new Error("User not found!");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};
