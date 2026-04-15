import { validationResult } from 'express-validator';
import ApiError from '../utills/ApiError.js';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const extractErrors = [];
  errors.array().map((err) => extractErrors.push({ [err.path]: err.msg }));
  return next(new ApiError(400, 'Validation Error', extractErrors));
};
