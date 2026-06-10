require('dotenv').config();
const User = require('../models/user');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../services/emailService");
//resgister api
const register = async (req, res) => {
  try {
    //  if (!req.body) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Request body is required",
    //   });
   // }
    const { name, email, password ,role} = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }
  const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{6,}$/;
   if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:"password must be at least 6 characters long and contain uppercase, lowercase, number, and special character",
      });
    }
    const existingUser = await User.findOne({
      where: { email },
    });
   if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }
 const hashedPassword = await bcrypt.hash(password, 10);
 const user = await User.create({
      name,
      email,
      password:hashedPassword,
      role,
    });
 res.status(201).json({
      success: true,
      message: "User registered successfully",
      user:{
        userId:user.id,
        useremail:user.email,
        userRole:user.role,
        createdAt:user.createdAt,
      }
    });
  } catch (error) {
    console.log(error);
 res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

//login api
const login=async(req,res)=>{
    try{
   const{email,password}=req.body;
   if(!email||!password){
    return res.status(400).json({
        success:false,
        message:"email and password are required."
    })
   }
   const user=await User.findOne({
    where:{email},
   })
   if(!user){
    return res.status(401).json({
        success:false,
        message:"No user with this email id exits in database."
    })
   }
   const ispassword=await bcrypt.compare(
    password,
    user.password
   );
   if(!ispassword){
    return res.status(401).json({
        success:false,
        message:"password do not match",
    })
   }
   const token=jwt.sign(
    {
       id:user.id,
       role:user.role,
    },
    process.env.JWT_SECRET,
   // console.log(process.env.JWT_SECRET),
    {
        expiresIn:"7d",
    }
  );
    return res.status(200).json({
     success: true,
     message: "Login successful",
     token,
     user: {
    userId:user.id,
    userName: user.name,
    userEmail: user.email,
    createdAt:user.createdAt,

    
  },
});
 }
  catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
//mail sending


// const sendTestEmail = async (req, res) => {
  
//   try {
//     const{email}=req.body;
//     const otp = Math.floor(100000 + Math.random() * 900000);
//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to:email,
//       subject:"welcome email",
//       html:`<h2>Hello ${user.name}</h2>
//     <p>You have successfully logged in.</p>`,
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Email sent successfully",
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to send email",
//     });
//   }
// };
// logout
// const logout = async (req, res) => {
//   try {
//     return res.status(200).json({
//       success: true,
//       message: "Logged out successfully",
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };
module.exports = {
  register,
  login,
  //sendTestEmail,
//logout,
};