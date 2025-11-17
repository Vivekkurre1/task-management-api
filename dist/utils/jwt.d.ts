interface TokenPayload {
    userId: string;
    email: string;
}
/**
 * @function generateAccessToken
 * @description
 * @param {TokenPayload} payload 
 * @returns {string} 
 */
export declare const generateAccessToken: (payload: TokenPayload) => string;
/**
 * @function generateRefreshToken
 * @description
 * @param {TokenPayload} payload
 * @returns {string}
 */
export declare const generateRefreshToken: (payload: TokenPayload) => string;
/**
 * @function verifyAccessToken
 * @description
 * @param {string} token 
 * @returns {TokenPayload | null}
 */
export declare const verifyAccessToken: (token: string) => TokenPayload | null;
/**
 * @function verifyRefreshToken
 * @description
 * @param {string} token
 * @returns {TokenPayload | null} 
 */
export declare const verifyRefreshToken: (token: string) => TokenPayload | null;
export { };