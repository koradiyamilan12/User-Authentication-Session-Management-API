import { StatusCodes } from 'http-status-codes';

import { STATUS } from '../constants/messages.js';

class ApiResponse {
  statusCode: number;
  status: string;
  message: string;

  constructor(statusCode: number, status: string, message: string) {
    this.statusCode = statusCode;
    this.status = status;
    this.message = message;
  }
}

function getOkResponse(message: string) {
  return new ApiResponse(StatusCodes.OK, STATUS.OK, message);
}

function getCreatedResponse(message: string) {
  return new ApiResponse(StatusCodes.CREATED, STATUS.CREATED, message);
}

function getUpdatedResponse(message: string) {
  return new ApiResponse(StatusCodes.OK, STATUS.OK, message);
}

function getDeletedResponse(message: string) {
  return new ApiResponse(StatusCodes.OK, STATUS.OK, message);
}

function getInternalErrorResponse(message: string) {
  return new ApiResponse(StatusCodes.INTERNAL_SERVER_ERROR, STATUS.ERROR, message);
}

function notFoundResponse(message: string) {
  return new ApiResponse(StatusCodes.NOT_FOUND, STATUS.NOT_FOUND, message);
}

function badRequestResponse(message: string) {
  return new ApiResponse(StatusCodes.BAD_REQUEST, STATUS.BAD_REQUEST, message);
}

function unauthorizedResponse(message: string) {
  return new ApiResponse(StatusCodes.UNAUTHORIZED, STATUS.UNAUTHORIZED, message);
}

export {
  getOkResponse,
  getCreatedResponse,
  getUpdatedResponse,
  getDeletedResponse,
  getInternalErrorResponse,
  notFoundResponse,
  badRequestResponse,
  unauthorizedResponse,
};
