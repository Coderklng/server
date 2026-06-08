const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Session = require("express-session");
const cookieParser = require("cookie-parser");
// Import Controllers and Middlewares
const dotenv = require("dotenv");

dotenv.config();

const Authorization = require("../controllers/authorization_token");
const {
    Signup,
    GetUserById,
    GetUsers,
    DeleteUserById,
    UpdateData
} = require("../controllers/users/user_controller");

const Login = require("../controllers/login_controller");
const Verification = require("../middleware/auth/verification_token");

// ==========================================
// USER AUTH & CRUD ROUTES
// ==========================================

// Route: POST /user/signup
// Description: Naya user register karne ke liye

router.use(Session({
    secret: process.env.SECRET,             // Prevents saving session if nothing changed
    resave: false,
    saveUninitialized: true,  // Saves new sessions even if they aren't modified
    cookie: { secure: false }
}));

router.use(cookieParser(process.env.SECRET));


router.post("/user/signup", Signup);

// Route: GET /user/login
// Description: Registered user ko login karne ke liye
router.post("/user/login", Login);

// Route: POST /create/token
// Description: Auth token generate karne ke liye


// Route: GET /user/all
// Description: Saare registered users ki list fetch karne ke liye
router.get("/user/all", GetUsers);

// Route: GET /user/:userId
// Description: Specific user ka details fetch karne ke liye
router.get("/user/:userId", GetUserById);

// Route: DELETE /user/delete/:userId
// Description: User account delete karne ke liye
router.delete("/user/delete/:userId", DeleteUserById); // Fixed typo in param: userId

// Route: PUT /user/update/:userId
// Description: User profile update karne ke liye
router.put("/user/update/:userId", UpdateData);

// Route: GET /verify/token
// Description: Middleware ka use karke token validate karna
// Note: Verification middleware yahan call ho raha hai

// --- SESSION CREATE (POST) ---
router.post("/session/create", async (req, res) => {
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
router.get("/session/get", async (req, res) => {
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



router.post("/set-custom-cookie", (req, res) => {
    const {value} = req.body;
    res.cookie("userCookie", value, {
        maxAge: 900000, // Cookie kitni der tak rahegi (milliseconds mein)
        httpOnly: true, // Client-side JavaScript se cookie access nahi ho payegi (Security ke liye)
        secure: false   // Agar HTTPS use kar rahe ho toh true karein
    });
    res.send("Cookie set ho gayi!");
});

router.get("/get-cookie", (req, res) => {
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


router.get("/verify/token", Verification, (req, res) => {
    const { iat, exp, ...user } = req.user;
    return res.status(200).json({
        message: "Token Validated Successfully",
        status: true,
        user
    });
});


module.exports = router;