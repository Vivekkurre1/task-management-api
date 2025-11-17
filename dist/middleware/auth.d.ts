import type { Request, Response, NextFunction } from 'express';
declare module 'express-serve-static-core' {
    interface Request {
        userId: string;
    }
}
/**
 * @function protect
 * @description 
 */
export declare const protect: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;