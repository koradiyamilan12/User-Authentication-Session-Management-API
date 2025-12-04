import { StatusCodes } from 'http-status-codes';

import { ERROR_MESSAGES } from '../constants/messages.js';

import CustomError from './customError.js';

class NotFoundError extends CustomError {
  constructor(message: string = ERROR_MESSAGES.USER_NOT_FOUND) {
    super(message, StatusCodes.NOT_FOUND);
  }
}

class BadRequestError extends CustomError {
  constructor(message: string = ERROR_MESSAGES.BAD_REQUEST) {
    super(message, StatusCodes.BAD_REQUEST);
  }
}

class UnauthorizedError extends CustomError {
  constructor(message: string = ERROR_MESSAGES.UNAUTHORIZED) {
    super(message, StatusCodes.UNAUTHORIZED);
  }
}

export { NotFoundError, BadRequestError, UnauthorizedError };
