

import { validationResult } from "express-validator"
import { ValidationError } from "../errors/validation";

//
export const validate = (req, res, next) => {

  const errors = validationResult(req);  // it will stop the req and store in errors

  if(!errors.isEmpty()){
    return next(new ValidationError("validation error", errors.array()))
  }

  next();
  

}