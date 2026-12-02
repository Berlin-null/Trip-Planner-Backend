import { body } from "express-validator";
import User from "../models/user";
import { ValidationError } from "../errors/validation";
import { validate } from "./validate";

export const createUserValidator = [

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
        .custom(async (value)=>{
          const user = await User.findOne({email:value})

          if(user){
            throw new ValidationError("user already Exist")
          }
          return true;
        }),

        validate
]


export const updateUserValidator = [

    body('name')
      .optional()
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
      .optional()
      .isLength({min :8})
      .withMessage("Password Must be at list 8 Character"),

      body('email')
        .optional()
        .isEmail()
        .withMessage('Email must be Vailed Email address')
        .custom(async (value)=>{
          const user = await User.findOne({email:value})

          if(user){
            throw new ValidationError("user already Exist")
          }
          return true;
        }),
        validate
        
]





