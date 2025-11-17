import type { Request, Response } from 'express';
/**
 * @route POST /auth/register
 * @description
 */
export declare const register: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route POST /auth/login
 * @description
 */
export declare const login: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route POST /auth/refresh
 * @description
 */
export declare const refreshToken: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route POST /auth/logout
 * @description
 */
export declare const logout: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;