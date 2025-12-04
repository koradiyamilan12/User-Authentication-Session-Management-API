import type { Request, Response } from 'express';

import { SUCCESS_MESSAGES } from '../constants/messages.js';
import {
  getAllUsersService,
  getUserByIdService,
  registerService,
  loginService,
  updateService,
  deleteService,
} from '../services/user.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generalResponse } from '../utils/generalResponse.js';
import {
  getOkResponse,
  getCreatedResponse,
  getUpdatedResponse,
  getDeletedResponse,
} from '../utils/response.js';

const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await getAllUsersService();
  return generalResponse(res, users, getOkResponse(SUCCESS_MESSAGES.USER_FETCHED));
});

const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await getUserByIdService(req?.params?.id);
  return generalResponse(res, user, getOkResponse(SUCCESS_MESSAGES.USER_FETCHED));
});

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await registerService(req?.body);
  return generalResponse(res, user, getCreatedResponse(SUCCESS_MESSAGES.USER_REGISTERED));
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginService(req?.body);
  return generalResponse(res, result, getOkResponse(SUCCESS_MESSAGES.USER_LOGGED_IN));
});

const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await updateService(req?.params?.id, req?.body);
  return generalResponse(res, user, getUpdatedResponse(SUCCESS_MESSAGES.USER_UPDATED));
});

const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await deleteService(req?.params?.id);
  return generalResponse(res, null, getDeletedResponse(SUCCESS_MESSAGES.USER_DELETED));
});

export { getAllUsers, getUserById, registerUser, loginUser, updateUser, deleteUser };
