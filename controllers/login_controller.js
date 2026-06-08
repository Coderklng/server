const jwt = require("jsonwebtoken");
const User = require("../models/config/users_db");
const bcrypt = require("bcrypt");

const Login = async (req, res) => {
    const { email, password } = req.body ;

    try {
        // 1. Sabse pehle input validate karein (Optimization: DB hit se pehle)
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required fields",
                status: false
            });
        }

        // 2. Database mein user search karein
        let db = await User.findOne({ email });
        if (!db) {
            return res.status(401).json({
                message: "Email not found",
                status: false
            });
        }

        // 3. Password compare karein
        const passwordDb = db.password;
        const security = await bcrypt.compare(password, passwordDb);
        const payloads ={
            "name":email     
        } 
         const token = jwt.sign(payloads,process.env.SECRET_KEY,{expiresIn:"12h"});
        if (security) {
            // TODO: Yaha JWT token generate karke response mein bhejna chahiye
            return res.status(201).json({
                message: "Login Successfully",
                status: true,
                token : token
            });
        }

        // 4. Agar password galat ho
        return res.status(401).json({
            message: "Your Password is not Valid",
            status: false
        });

    } catch (error) {
        // 5. Server error handling
        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
            status: false
        });
    }
}

module.exports = Login;