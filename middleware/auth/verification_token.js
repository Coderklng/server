const jwt = require("jsonwebtoken");

const Verification = (req, res, next) => {
    try {
        const bearerHeader = req.headers['authorization'];
        if (!bearerHeader) {
            return res.status(401).json({
                message: "Access Denied. No Token Provided"
            });
        }

        const parts = bearerHeader.split(" ");
        if (parts[0].toLowerCase() !== "bearer" || parts.length !== 2) {
            return res.status(401).json({
                message: "Invalid Token Format"
            });
        }

        const token = parts[1];
        
        // Token verify karein
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded;
        
        // Sahi hone par agle handler par bhejein
        next(); 
    } catch (error) {
        // Agar token expired ya invalid hai, toh 401 Unauthorized bhejiyye, 500 nahi.
        // Aur standard response return kijiye bina crash kiye.
        return res.status(401).json({ 
            message: "Invalid or expired token.",
            error: error.message 
        });
    }
}

module.exports = Verification;