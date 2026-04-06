import { validationResult } from 'express-validator';
import { Apierror } from '../utils/apierror.util.js';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const extractErrors = [];
  errors.array().map((err) => extractErrors.push({ [err.param]: err.msg }));
  throw new Apierror(400, 'Validation Error', extractErrors);
};
