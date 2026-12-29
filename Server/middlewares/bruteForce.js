// middlewares/bruteForce.js
import User from "../models/user.js";
import AppError from "../utils/AppError.js";

/**
 * Blocks login attempts while an account's temporary lockout window is active.
 */
export const bruteForceProtection = async (req, res, next) => {
  const { email } = req.body;
  if (!email) return next();

  const existingUser = await User.findOne({ email }).select(
    "+failedLoginAttempts +lockUntil"
  );
  if (!existingUser) return next();

  // If account is locked
  if (existingUser.lockUntil && existingUser.lockUntil > Date.now()) {
    return next(
      new AppError(
        "Account temporarily locked due to many failed attempts.",
        423
      )
    );
  }

  next();
};
