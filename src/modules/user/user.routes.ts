import { Router } from 'express';
import * as userController from './user.controller';

const router = Router();

router.get('/profile', userController.authenticate, userController.getProfile);

export default router;
