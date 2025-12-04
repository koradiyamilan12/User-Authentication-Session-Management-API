import { ERROR_MESSAGES } from '../constants/messages.js';
import { createSessionRepo } from '../repository/session.repo.js';
import {
  registerRepo,
  loginRepo,
  updateRepo,
  deleteRepo,
  getAllUsersRepo,
  getUserByIdRepo,
} from '../repository/user.repo.js';
import { BadRequestError, UnauthorizedError, NotFoundError } from '../utils/errors.js';
import { comparePassword } from '../utils/hashPassword.js';
import { generateToken } from '../utils/jwt.js';

const getAllUsersService = async () => {
  const users = await getAllUsersRepo();
  console.log('users', users);
  return users;
};

const getUserByIdService = async (id: string) => {
  if (!id) {
    throw new BadRequestError(ERROR_MESSAGES.ID_REQUIRED);
  }
  const user = await getUserByIdRepo(id);
  if (!user) {
    throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
  }
  return user;
};

const registerService = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  if (!name || !email || !password) {
    throw new BadRequestError(ERROR_MESSAGES.ALL_FIELDS_REQUIRED);
  }
  const user = await registerRepo(name, email, password);
  return user;
};

const loginService = async ({ email, password }: { email: string; password: string }) => {
  if (!email || !password) {
    throw new BadRequestError(ERROR_MESSAGES.ALL_FIELDS_REQUIRED);
  }
  const user = await loginRepo(email);
  if (!user) {
    throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
  }
  const isValid = await comparePassword(password, user.password);
  if (!isValid) {
    throw new UnauthorizedError(ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  const token = generateToken({ id: user.id, email: user.email });

  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);

  const sessionData = {
    token,
    expiresAt,
    userId: user.id!,
  };

  const session = await createSessionRepo(sessionData);

  return { token, session, user };
};

const updateService = async (id: string, data: any) => {
  if (!id || !data) {
    throw new BadRequestError(ERROR_MESSAGES.ALL_FIELDS_REQUIRED);
  }
  const user = await updateRepo(id, data);
  if (!user) {
    throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
  }
  return user;
};

const deleteService = async (id: string) => {
  if (!id) {
    throw new BadRequestError(ERROR_MESSAGES.ID_REQUIRED);
  }
  await deleteRepo(id);
};

export {
  getAllUsersService,
  getUserByIdService,
  registerService,
  loginService,
  updateService,
  deleteService,
};
