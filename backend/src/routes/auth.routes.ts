import { Router } from 'express';
import { signup, login } from '../controllers/auth.controller';
import { validateBody } from '../middlewares/validate.middleware';

const router = Router();
router.post('/signup', validateBody(['name', 'email', 'password']), signup);
router.post('/login', validateBody(['email', 'password']), login);
export default router;
