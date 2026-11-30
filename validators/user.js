import { body } from "express-validator";

const createUserValidator = [

    body('name')
      .notEmpty()
      .withMessage("Name cannot be Empty")
      .isAlpha() // here it means name shouldnot be number
      .withMessage("Name can only contain letters")
      .trim()
      .escape(),

    body('address')
      .optional()
      .isString()
      .withMessage("address must be String")
      .trim()
      .escape(),


      body('password')
      .notEmpty()
      .withMessage("password mustnot be Empty")
      .isLength({min :8})
      .withMessage("Password Must be at list 8 Character"),

      body('email')
        .notEmpty()
        .withMessage('Email must not Empty')
        .isEmail()
        .withMessage('Email must be Vailed Email address')
        

      








]

