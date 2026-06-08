const Razorpay = require("razorpay");
const crypto = require("crypto");
const dotenv = require("dotenv");

const razorpay = new Razorpay({
    key_id :process.env.KEY_ID,
    key_secret : process.env.KEY_SECRET
});


const createOrder = async(req,res)=>{
    const {name,amount,courseName} = req.body;
    const randomUser = Math.random() * 10000;
    try{
     if(!name || !amount || !courseName){
        return res.status(400).json({
           message : "Name ,Amount,CourseName fields are required",
           status : false
        });
     }   
     const options = {
        amount : amount * 100,
        currency : "INR",
        receipt :  `receipt_order_${randomUser}`,
        payment_capture : 1,
        notes : {
            course : courseName,
            user : name,
            platform : "Study App"
        }       
     }
    const order = await razorpay.orders.create(options);
    return res.status(201).json({
            message: "Order Created Successfully",
            order: order,
            status: true // Success ke liye true
        });
    }catch(error){
       return res.status(500).json({
        message : "Internal Server Error",
        status : false,
        error: error.message
       }) 
    }
}


const VerifyPayment = async(req,res) =>{
   try{
     const {razorpay_order_id,razorpay_payment_id,razorpay_signature} = req.body;
     const body = razorpay_order_id  + "|" + razorpay_payment_id;
     const signature = crypto.createHmac("sha256",process.env.KEY_SECRET).update(body.toString()).digest("hex");
     const isAuthenticate = signature === razorpay_signature;
     if(isAuthenticate){
        res.status(200).json({
           message : "Payment Verified Successfully",
           status : true 
        });
     }else{
       return  res.status(400).json({
           message : "Invalid Password",
           status : false 
        });
     }
   }catch(error){
     res.status(500).json({
        status: true,
        message : error.message
     });
   }
}


module.exports = {
    createOrder,
    VerifyPayment
};