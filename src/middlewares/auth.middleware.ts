import type { Request, Response, NextFunction } from 'express';

import { ERROR_MESSAGES } from '../constants/messages.js';
import { UnauthorizedError } from '../utils/errors.js';
import { verifyToken } from '../utils/jwt.js';

const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError(ERROR_MESSAGES.TOKEN_REQUIRED);
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
      throw new UnauthorizedError(ERROR_MESSAGES.INVALID_TOKEN);
    }

    (req as any).user = decoded;
    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      return next(new UnauthorizedError(ERROR_MESSAGES.TOKEN_EXPIRED));
    }
    console.error('Auth Middleware Error:', error);
    next(new UnauthorizedError(`${ERROR_MESSAGES.INVALID_TOKEN}: ${error.message}`));
  }
};

export default authMiddleware;
