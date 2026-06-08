const express = require("express");
const QuizRouter = express.Router();
const Session = require("express-session");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

dotenv.config();
// Controller functions ko import kar rahe hain
const { 
    CreateQuiz, 
    GetQuiz, 
    GetQuizById, 
    UpdateQuizById, 
    DeleteQuizById 
} = require("../controllers/quiz/quiz_controller");

// ==========================================
// QUIZ ROUTES
// ==========================================

QuizRouter.use(Session({
    secret: process.env.SECRET_KEY_QUIZ,
    resave: false,
    saveUninitialized: false, // Generally 'false' better hota hai
    cookie: { httpOnly: true, secure: false }
}));

QuizRouter.use(cookieParser(process.env.SECRET_KEY_QUIZ));


// Route: POST /api/quiz/add
// Description: Naya quiz question database mein add karne ke liye
QuizRouter.post("/add", CreateQuiz);

// Route: GET /api/quiz/get
// Description: Saare available quiz questions ko fetch karne ke liye
QuizRouter.get("/get", GetQuiz);

// Route: GET /api/quiz/get/:userId
// Description: Specific ID ke zariye single quiz question fetch karne ke liye
// Note: Frontend se 'userId' (ya 'quizId') params mein bhejna hoga
QuizRouter.get("/get/:quizId", GetQuizById);

// Route: PUT /api/quiz/update/:userId
// Description: Existing quiz question ko update karne ke liye
QuizRouter.put("/update/:quizId", UpdateQuizById);

// Route: DELETE /api/quiz/delete/:userId
// Description: Specific ID ke zariye quiz question ko permanent delete karne ke liye
QuizRouter.delete("/delete/:quizId", DeleteQuizById);


QuizRouter.post("/session/create", async (req, res) => {
    try {
        const { name } = req.body; // Body se sirf name extract karein
        if (!name) {
            return res.status(400).json({ message: "Name is required", status: false });
        }
        
        req.session.name = name;
        return res.status(201).json({
            message: 'Session set successfully',
            status: true
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", status: false });
    }
});

// --- SESSION GET (GET) ---
QuizRouter.get("/session/get", async (req, res) => {
    try {
        // Check karein ki session mein data exist karta hai ya nahi
        if (!req.session.name) {
            return res.status(404).json({
                message: 'No session found',
                status: false
            });
        }

        return res.status(200).json({
            message: 'Session retrieved successfully',
            data: req.session.name,
            status: true
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", status: false });
    }
});



QuizRouter.post("/set-custom-cookie", (req, res) => {
    const {value} = req.body;
    res.cookie("userCookie", value, {
        maxAge: 900000, // Cookie kitni der tak rahegi (milliseconds mein)
        httpOnly: true, // Client-side JavaScript se cookie access nahi ho payegi (Security ke liye)
        secure: false   // Agar HTTPS use kar rahe ho toh true karein
    });
    res.send("Cookie set ho gayi!");
});

QuizRouter.get("/get-cookie", (req, res) => {
    // Cookie ko retrieve karna
    const myCookie = req.cookies["userCookie"];

    if (myCookie) {
        return res.status(200).json({
            message: "Cookie mil gayi!",
            data: myCookie,
            status: true
        });
    }

    return res.status(404).json({
        message: "Cookie nahi mili",
        status: false
    });
});


module.exports = QuizRouter;