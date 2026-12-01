//validation error 

export class ValidationError extends Error{
  constructor(message, error = []){
    this.message= message;
    this.errors = errors;
    this.name = ValidationError;
  }
}