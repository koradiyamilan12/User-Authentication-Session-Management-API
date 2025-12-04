import { ERROR_MESSAGES } from '../constants/messages.js';
import type { ISession } from '../interfaces/session.interface.js';
import {
  createSessionRepo,
  getAllSessionsRepo,
  getSessionByIdRepo,
  getSessionByTokenRepo,
  deleteSessionRepo,
  deleteUserSessionsRepo,
} from '../repository/session.repo.js';
import { BadRequestError, NotFoundError } from '../utils/errors.js';

const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const createSessionService = async (sessionData: ISession) => {
  if (!sessionData.userId || !sessionData.token || !sessionData.expiresAt) {
    throw new BadRequestError(ERROR_MESSAGES.ALL_FIELDS_REQUIRED);
  }
  if (!uuidRegex.test(sessionData.userId)) {
    throw new BadRequestError(ERROR_MESSAGES.INVALID_UUID);
  }
  const session = await createSessionRepo(sessionData);
  return session;
};

const getAllSessionsService = async () => {
  return await getAllSessionsRepo();
};

const getSessionByIdService = async (id: string) => {
  if (!id) throw new BadRequestError(ERROR_MESSAGES.ID_REQUIRED);
  if (!uuidRegex.test(id)) throw new BadRequestError(ERROR_MESSAGES.INVALID_UUID);
  const session = await getSessionByIdRepo(id);
  if (!session) throw new NotFoundError(ERROR_MESSAGES.SESSION_NOT_FOUND);
  return session;
};

const getSessionByTokenService = async (token: string) => {
  if (!token) throw new BadRequestError(ERROR_MESSAGES.TOKEN_REQUIRED);
  const session = await getSessionByTokenRepo(token);
  if (!session) throw new NotFoundError(ERROR_MESSAGES.SESSION_NOT_FOUND);
  return session;
};

const deleteSessionService = async (id: string) => {
  if (!id) throw new BadRequestError(ERROR_MESSAGES.ID_REQUIRED);
  if (!uuidRegex.test(id)) throw new BadRequestError(ERROR_MESSAGES.INVALID_UUID);
  const deleted = await deleteSessionRepo(id);
  return { deleted };
};

const deleteUserSessionsService = async (userId: string) => {
  if (!userId) throw new BadRequestError(ERROR_MESSAGES.ID_REQUIRED);
  if (!uuidRegex.test(userId)) throw new BadRequestError(ERROR_MESSAGES.INVALID_UUID);
  const deleted = await deleteUserSessionsRepo(userId);
  return { deleted };
};

export {
  createSessionService,
  getAllSessionsService,
  getSessionByIdService,
  getSessionByTokenService,
  deleteSessionService,
  deleteUserSessionsService,
};
