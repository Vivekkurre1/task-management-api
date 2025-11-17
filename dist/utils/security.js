import * as bcrypt from "bcryptjs";
const SALT_ROUNDS = 10;
/**
 * @function hashPassword
 * @description
 * @param {string} password
 * @returns {Promise<string>}
 */
export const hashPassword = (password) => {
  return bcrypt.hash(password, SALT_ROUNDS);
};
/**
 * @function comparePasswords
 * @description
 * @param {string} plainPassword
 * @param {string} hashedPassword
 * @returns {Promise<boolean>}
 */
export const comparePasswords = (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
