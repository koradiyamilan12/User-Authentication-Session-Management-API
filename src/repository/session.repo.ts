import type { ISession } from '../interfaces/session.interface.js';
import Session from '../models/session.model.js';
import User from '../models/user.model.js';

// const userSession = // joins

const createSessionRepo = async (sessionData: ISession) => {
  const session = await Session.create(sessionData);
  return session;
};

const getAllSessionsRepo = async () => {
  const sessions = await Session.findAll({
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'],
      },
    ],
  });
  return sessions;
};

const getSessionByIdRepo = async (id: string) => {
  const session = await Session.findByPk(id, {
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'],
      },
    ],
  });
  return session;
};

const getSessionByTokenRepo = async (token: string) => {
  const session = await Session.findOne({ where: { token } });
  return session;
};

const deleteSessionRepo = async (id: string) => {
  await Session.destroy({ where: { id } });
};

const deleteUserSessionsRepo = async (userId: string) => {
  await Session.destroy({ where: { userId } });
};

export {
  createSessionRepo,
  getAllSessionsRepo,
  getSessionByIdRepo,
  getSessionByTokenRepo,
  deleteSessionRepo,
  deleteUserSessionsRepo,
};
