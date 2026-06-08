const mongoose = require("mongoose");
// Note: dotenv.config() aur connection yahan se hat gaya hai

// Connection ke bina plugin ko initialize karne ka standard tarika

const dotenv = require("dotenv");
dotenv.config();
mongoose.connect(process.env.MONGO_URI,{ // this is usually helps to connection 

}).then(()=>console.log("Database Connected Successfully")).catch((error)=>console.log(error));


const UserSchema = new mongoose.Schema({ 
   name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
   },
   email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
   },
   password: {
    type: String,
    trim: true,
    required: true,
    minlength: 6,
   }
}, { timestamps: true }); // Pro-Tip: Yeh lagane se 'createdAt' aur 'updatedAt' apne aap ban jata hai

// Plugin apply kiya


const User = mongoose.model("User", UserSchema); 

module.exports = User;