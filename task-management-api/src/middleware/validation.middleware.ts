import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationChain } from 'express-validator';
import { BadRequestError } from '../utils/errors';

export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    void res;
    try {
      // Run all validations
      await Promise.all(validations.map(validation => validation.run(req)));

      const errors = validationResult(req);
      if (errors.isEmpty()) {
        return next();
      }

      const extractedErrors: { [key: string]: string }[] = [];
      errors.array().map(err => {
        if ('path' in err) {
          extractedErrors.push({ [err.path]: err.msg });
        }
      });

      return next(new BadRequestError(JSON.stringify(extractedErrors)));
    } catch (error) {
      return next(error);
    }
  };
};
