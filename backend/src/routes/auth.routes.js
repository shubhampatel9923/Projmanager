import { Router } from 'express';
import registerUser, { login, logout } from '../controller/auth.controller.js';
import { userRajisterValidator, userLoginValidator } from '../validators/index.js';
import { validateRequest } from '../middleware/validator.middleware.js';
import verifyJwtToken from '../middleware/auth.middleware.js'

const router = Router();

router
  .route('/register')
  .post(userRajisterValidator(), validateRequest, registerUser);

router
  .route('/login')
  .post(userLoginValidator(), validateRequest, login);

  router.route('/logout').post(verifyJwtToken,logout)
export default router;
