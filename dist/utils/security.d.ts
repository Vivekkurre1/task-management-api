/**
 * @function hashPassword
 * @description 
 * @param {string} password 
 * @returns {Promise<string>} 
 */
export declare const hashPassword: (password: string) => Promise<string>;
/**
 * @function comparePasswords
 * @description
 * @param {string} plainPassword
 * @param {string} hashedPassword 
 * @returns {Promise<boolean>} 
 */
export declare const comparePasswords: (plainPassword: string, hashedPassword: string) => Promise<boolean>;