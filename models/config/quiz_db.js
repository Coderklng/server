const mongoose = require("mongoose"); // this create the connection with mongodb 
const AutoIncrement = require("mongoose-sequence");
const dotenv = require("dotenv");

dotenv.config() // this help the access data in .env file

mongoose.connect(process.env.MONGO_URI,{ // this is usually helps to connection 

}).then(()=>console.log("Database Connected Successfully")).catch((error)=>console.log(error));


const QuizSchema = new mongoose.Schema({ // this is the structure of my documents Format 
    question :{
        type: String,
        required : true,
        trim: true
    },
    options: {
        type: [String],
        required : true
    },
    answer:{
        type: String,
        required : true
    },
    difficulty : {
        type: String,
        enum : ["easy","medium","hard"],
        default : "easy",
    }
},{timestamps:true});

const Quiz = mongoose.model("Quiz",QuizSchema); // this is help to create document nam eis Quiz

module.exports =  Quiz;