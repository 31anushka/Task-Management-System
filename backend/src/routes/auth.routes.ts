import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { registerValidator, loginValidator, refreshValidator } from '../validators/auth.validators';

const router = Router();

router.post('/register', registerValidator, validate, authController.register.bind(authController));
router.post('/login', loginValidator, validate, authController.login.bind(authController));
router.post('/refresh', refreshValidator, validate, authController.refresh.bind(authController));
router.post('/logout', authController.logout.bind(authController));
router.post('/logout-all', authenticate, authController.logoutAll.bind(authController));
router.get('/me', authenticate, authController.me.bind(authController));

export default router;
