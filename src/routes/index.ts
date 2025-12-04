import express from 'express';

import sessionRoutes from './session.routes.js';
import userRoutes from './user.routes.js';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/sessions', sessionRoutes);

export default router;
