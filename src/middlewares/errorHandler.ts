import type { Request, Response, NextFunction } from 'express';

import logger from '../config/logger.js';
import { ERROR_MESSAGES } from '../constants/messages.js';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../utils/errors.js';
import { generalResponse } from '../utils/generalResponse.js';
import {
  badRequestResponse,
  getInternalErrorResponse,
  notFoundResponse,
  unauthorizedResponse,
} from '../utils/response.js';

const errorResponseMap = new Map([
  [BadRequestError, badRequestResponse],
  [NotFoundError, notFoundResponse],
  [UnauthorizedError, unauthorizedResponse],
]);

const errorHandler = (
  err: Error & { details?: unknown },
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // Log error with Winston
  logger.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    details: err.details || null,
    path: req.originalUrl,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  for (const [ErrorClass, responseFn] of errorResponseMap.entries()) {
    if (err instanceof ErrorClass) {
      return generalResponse(res, null, responseFn(err.message));
    }
  }

  return generalResponse(
    res,
    null,
    getInternalErrorResponse(err?.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR),
  );
};

export default errorHandler;
