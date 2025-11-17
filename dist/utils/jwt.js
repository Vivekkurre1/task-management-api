import * as jwt from "jsonwebtoken";
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "your_default_access_secret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "your_default_refresh_secret";
const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY = "7d";
/**
 * @function generateAccessToken
 * @description
 * @param {TokenPayload} payload
 * @returns {string}
 */
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRY,
  });
};
/**
 * @function generateRefreshToken
 * @description
 * @param {TokenPayload} payload
 * @returns {string}
 */
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRY,
  });
};
/**
 * @function verifyAccessToken
 * @description
 * @param {string} token
 * @returns {TokenPayload | null}
 */
export const verifyAccessToken = (token) => {
  try {
    const payload = jwt.verify(token, ACCESS_TOKEN_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
};
/**
 * @function verifyRefreshToken
 * @description
 * @param {string} token
 * @returns {TokenPayload | null}
 */
export const verifyRefreshToken = (token) => {
  try {
    const payload = jwt.verify(token, REFRESH_TOKEN_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
};
