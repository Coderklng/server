const express = require("express");
const NotesRouter = express.Router();
const Session = require("express-session");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

dotenv.config();

// Notes controller se functions import kar rahe hain
const { 
    CreateNotes, 
    GetNotes, 
    GetNotesById, 
    UpdateNotesById, 
    DeleteNotesById 
} = require("../controllers/notes/notes_controller");

const {createOrder,VerifyPayment} = require("../controllers/Payments/payment_api");


// ==========================================
// NOTES ROUTES
// ==========================================

NotesRouter.use(Session({
    secret: process.env.SECRET_KEY_NOTES,
    resave: false,
    saveUninitialized: false, // Generally 'false' better hota hai
    cookie: { httpOnly: true, secure: false }
}));


NotesRouter.use(cookieParser(
    process.env.SECRET_KEY_NOTES
));

// Route: POST /api/notes/add
// Description: Naya note create aur save karne ke liye
NotesRouter.post("/add", CreateNotes);

// Route: GET /api/notes/get
// Description: Saare saved notes ko fetch karne ke liye
NotesRouter.get("/get", GetNotes);

// Route: GET /api/notes/get/:noteId
// Description: ID ke zariye specific note fetch karne ke liye
NotesRouter.get("/get/:noteId", GetNotesById);

// Route: PUT /api/notes/update/:noteId
// Description: Existing note ko update karne ke liye
NotesRouter.put("/update/:noteId", UpdateNotesById);

// Route: DELETE /api/notes/delete/:noteId
// Description: ID ke zariye note ko permanently remove karne ke liye
NotesRouter.delete("/delete/:noteId", DeleteNotesById);

NotesRouter.post("/payment",createOrder);

NotesRouter.post("/verify/payment",VerifyPayment);

NotesRouter.post("/session/create", async (req, res) => {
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
NotesRouter.get("/session/get", async (req, res) => {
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



NotesRouter.post("/set-custom-cookie", (req, res) => {
    const {value} = req.body;
    res.cookie("userCookie", value, {
        maxAge: 900000, // Cookie kitni der tak rahegi (milliseconds mein)
        httpOnly: true, // Client-side JavaScript se cookie access nahi ho payegi (Security ke liye)
        secure: false   // Agar HTTPS use kar rahe ho toh true karein
    });
    res.send("Cookie set ho gayi!");
});

NotesRouter.get("/get-cookie", (req, res) => {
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


module.exports = NotesRouter;