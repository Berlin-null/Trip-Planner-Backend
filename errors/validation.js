

//validation error 

export class ValidationError extends Error{
  constructor(message, error = []){
    super(message);
    this.status = 400;
    this.message= message;
    this.errors = error;
    this.name = ValidationError;
  }
}



