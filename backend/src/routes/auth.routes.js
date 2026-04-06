import { Router } from 'express';
import registerUser from '../controller/auth.controller.js';
import { userRajisterValidator } from '../validators/index.js';
import { validateRequest } from '../middleware/validator.middleware.js';

const router = Router();

router
  .route('/register')
  .post(userRajisterValidator(), validateRequest, registerUser);

export default router;
