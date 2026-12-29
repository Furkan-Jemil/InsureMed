import crypto from "crypto";

/**
 * Hashes a plain token string using SHA-256.
 */
export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");
