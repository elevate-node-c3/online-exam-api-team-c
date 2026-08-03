import { Router } from 'express';
import { authenticate } from '@common/middleware/auth.middleware';
import { getProfile } from './profile.controller';


const router = Router();

router.get('/profile', authenticate, getProfile);

export default router;
