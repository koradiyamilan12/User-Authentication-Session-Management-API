import type { Request, Response } from 'express';

import { SUCCESS_MESSAGES } from '../constants/messages.js';
import {
  createSessionService,
  getAllSessionsService,
  getSessionByIdService,
  getSessionByTokenService,
  deleteSessionService,
  deleteUserSessionsService,
} from '../services/session.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generalResponse } from '../utils/generalResponse.js';
import { getOkResponse, getCreatedResponse, getDeletedResponse } from '../utils/response.js';

const getAllSessions = asyncHandler(async (req: Request, res: Response) => {
  const sessions = await getAllSessionsService();
  return generalResponse(res, sessions, getOkResponse(SUCCESS_MESSAGES.SESSION_FETCHED));
});

const getSessionById = asyncHandler(async (req: Request, res: Response) => {
  const session = await getSessionByIdService(req.params.id);
  return generalResponse(res, session, getOkResponse(SUCCESS_MESSAGES.SESSION_FETCHED));
});

const getSessionByToken = asyncHandler(async (req: Request, res: Response) => {
  const session = await getSessionByTokenService(req.params.token);
  return generalResponse(res, session, getOkResponse(SUCCESS_MESSAGES.SESSION_FETCHED));
});

const createSession = asyncHandler(async (req: Request, res: Response) => {
  const session = await createSessionService(req.body);
  return generalResponse(res, session, getCreatedResponse(SUCCESS_MESSAGES.SESSION_CREATED));
});

const deleteSession = asyncHandler(async (req: Request, res: Response) => {
  await deleteSessionService(req.params.id);
  return generalResponse(res, null, getDeletedResponse(SUCCESS_MESSAGES.SESSION_DELETED));
});

const deleteUserSessions = asyncHandler(async (req: Request, res: Response) => {
  await deleteUserSessionsService(req.params.userId);
  return generalResponse(res, null, getDeletedResponse(SUCCESS_MESSAGES.SESSION_DELETED));
});

export {
  getAllSessions,
  getSessionById,
  getSessionByToken,
  createSession,
  deleteSession,
  deleteUserSessions,
};
