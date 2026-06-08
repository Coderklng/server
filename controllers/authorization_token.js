const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const Authorization = (req, res) => {
  try {
    const { name, email } = req.body;

    // 1. Validation check
    if (!name || !email) {
      return res.status(400).json({ 
        message: "Name and email are required fields", 
        status: false 
      });
    }

    const payload = { name, email };

    // Synchronous tareeqa: isme direct token return hota hai, callback ki zaroorat nahi hoti
    const authToken = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: '5h' });
    
    return res.status(200).json({ 
      message: "Your Token Created Successfully", 
      status: true, 
      token: authToken 
    });
    
  } catch (error) {
    // Agar token sign hone me koi dikkat aayi toh seedha catch block handle karega
    return res.status(500).json({ 
      message: "Your Token can't be created or Internal Server Error", 
      status: false,
      error: error.message 
    });
  }
};

module.exports = Authorization;