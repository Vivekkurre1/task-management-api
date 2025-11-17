import bcrypt from 'bcryptjs';

// Password Encryption
const SALT_ROUNDS = 10; 

/**
 * @function hashPassword
 * @description 
 * @param {string} password
 * @returns {Promise<string>}
 */
export const hashPassword = (password: string): Promise<string> => {
    return bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * @function comparePasswords
 * @description
 * @param {string} plainPassword
 * @param {string} hashedPassword
 * @returns {Promise<boolean>}
 */
export const comparePasswords = (plainPassword: string, hashedPassword: string): Promise<boolean> => {
    return bcrypt.compare(plainPassword, hashedPassword);
};