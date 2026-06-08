const bcrypt = require("bcrypt");
const User = require("../../models/config/users_db.js");
const Notes = require("../../models/config/notes_db.js");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
// ==========================================
// 1. USER SIGNUP CONTROLLER
// ==========================================
const Signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation Check
        if (!name || !email || !password) {
            return res.status(400).json({
                status: false,
                message: "All fields (name, email, password) are required."
            });
        }

        // Email Duplication Check
        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                status: false,
                message: "This email address is already registered."
            });
        }

        // Password Hashing
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Database Insertion
        const newUser = await User.create({
            name: name,
            email: email,
            password: hashedPassword
        });
    
 
       
        // 201 Created for dynamic document insertion
        return res.status(201).json({
            status: true,
            message: "User registered successfully.",
            userId: newUser._id,
        });

    } catch (error) {
        console.error("Signup Error:", error.message);
        return res.status(500).json({
            status: false,
            message: "Internal server error occurred during signup.",
            error: error.message
        });
    }
}


// ==========================================
// 3. GET ALL USERS CONTROLLER
// ==========================================
const GetUsers = async (req, res) => {
    try {
        let users = await User.find().select("-password"); // Professional trick: Password data hide kar diya fetch se

        // Data fetch karne par status 200 OK bhejte hain
        return res.status(200).json({
            status: true,
            message: "Users fetched successfully.",
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error("GetUsers Error:", error.message);
        return res.status(500).json({
            status: false,
            message: "Failed to fetch users data."
        });
    }
}

// ==========================================
// 4. GET USER BY ID CONTROLLER
// ==========================================
const GetUserById = async (req, res) => {
    const userId = req.params.userId;
    try {
        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "User ID parameter is missing in request route."
            });
        }

        let user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ // 404 Not Found standard hai
                status: false,
                message: "User not found with the provided ID."
            });
        }

        return res.status(200).json({
            status: true,
            message: "User details retrieved successfully.",
            data: user
        });

    } catch (error) {
        console.error("GetUserById Error:", error.message);
        return res.status(500).json({
            status: false,
            message: "Internal server error while fetching user details.",
            error: error.message
        });
    }
}

// ==========================================
// 5. UPDATE USER DATA CONTROLLER
// ==========================================
const UpdateData = async (req, res) => {
    const { name, email, password } = req.body;
    const userId = req.params.userId; // Fix: Case-sensitive userId params se match kiya

    try {
        // Validation Check
        if (!name || !email || !password) {
            return res.status(400).json({
                status: false,
                message: "All update fields (name, email, password) must be provided."
            });
        }

        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "User ID is required to perform update operation."
            });
        }

        // New Password Hashing for security
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedNewPassword = await bcrypt.hash(password, salt);

        // Find and Update
        let updatedUser = await User.findByIdAndUpdate(
            userId,
            { name: name, email: email, password: hashedNewPassword },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                status: false,
                message: "Update failed. User not found."
            });
        }

        return res.status(200).json({
            status: true,
            message: "User profile updated successfully.",
            data: updatedUser
        });

    } catch (error) {
        console.error("UpdateData Error:", error.message);
        return res.status(500).json({
            status: false,
            message: "Internal server error during user update operation.",
            error: error.message
        });
    }
}


// ==========================================
// 6. DELETE USER DATA CONTROLLER
// ==========================================
const DeleteUserById = async (req, res) => {
    const userId = req.params.userId;
    try {
        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "User ID is required for deletion." // Update se change kiya
            });
        }

        let deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({
                status: false,
                message: "User not found with the provided ID."
            });
        }

        return res.status(200).json({
            status: true,
            message: "User profile deleted successfully.",
            data: deletedUser // Yahan wahi data milega jo delete hua hai
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Internal server error during deletion.", // Update se change kiya
            error: error.message
        });
    }
}


// Sabhi controllers ko export kiya taaki routing m makkhan jaisa use ho sake
module.exports = {
    Signup,
    GetUsers,
    GetUserById,
    UpdateData,
    DeleteUserById // 👈 Export list mein add kar diya!
};