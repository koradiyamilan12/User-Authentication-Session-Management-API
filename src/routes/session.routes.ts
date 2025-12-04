import { Router } from 'express';

import {
  createSession,
  deleteSession,
  getAllSessions,
  getSessionById,
} from '../controllers/session.controller.js';
const router = Router();
import authMiddleware from '../middlewares/auth.middleware.js';

router.post('/', authMiddleware, createSession);
router.get('/', authMiddleware, getAllSessions);

router.get('/:id', authMiddleware, getSessionById);
router.delete('/:id', authMiddleware, deleteSession);

export default router;
