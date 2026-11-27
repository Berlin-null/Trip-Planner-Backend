import mangoose from 'mangoose';


const connectDB = async() => {
try{
  await mangoose.connect('mangodb://127.0.0.1:27017/trip-planner');
  console.log("mangoDb connected Sucessfully");

}

catch(error){
  console.error(`error was problem in mango ${error}`)
  process.exit(1);
}


};

export default connectDB;