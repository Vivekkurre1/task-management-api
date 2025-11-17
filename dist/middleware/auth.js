import { verifyAccessToken } from "../utils/jwt.js";
/**
 * @function protect
 * @description
 */
export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: No token provided" });
  }
  const parts = authHeader.split(" ");
  if (parts.length !== 2) {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid token format" });
  }
  const token = parts[1];
  const payload = verifyAccessToken(token);
  if (!payload) {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or expired access token" });
  }
  req.userId = payload.userId;
  next();
};
