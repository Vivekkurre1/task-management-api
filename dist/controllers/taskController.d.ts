import type { Request, Response } from 'express';
/**
 * @route GET /tasks
 * @description 
 */
export declare const getTasks: (req: Request, res: Response) => Promise<void>;
/**
 * @route POST /tasks
 * @description 
 */
export declare const createTask: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route GET /tasks/:id
 * @description 
 */
export declare const getTaskById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route PATCH /tasks/:id
 * @description
 */
export declare const updateTask: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route DELETE /tasks/:id
 * @description 
 */
export declare const deleteTask: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * @route PATCH /tasks/:id/toggle
 * @description
 */
export declare const toggleTask: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;