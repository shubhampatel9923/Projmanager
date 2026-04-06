import User from "../modal/user.modal.js";
import ApiSuccess from "../utills/ApiSuccess.js";
import ApiError from "../utills/ApiError.js";
import asyncHandler from "../utills/asyncHandler.js";
import sendEmail from "../utills/sendMail.js";
import {verificationMailTemplate, forgotPasswordMailTemplate} from "../utills/mailTemplates.js";


const generateAccessAndRefreshToken = asyncHandler(async (userId) => {
    try
    {
     const user =  await User.findById(userId)
    
     const accessToken = user.generateAccessToken(); 
     const refreshToken = user.generateRefreshToken();
     user.refreshToken = refreshToken;
     await user.save({validateBeforeSave: false});
     return { accessToken, refreshToken };
    }
    catch(error)
    {
        throw new ApiError(500, "Internal Server Error");
    }
})

const registerUser = asyncHandler(async (req, res, next) => {
    const {username, email, password, role} = req.body;
    const existingUser = await User.findOne({
        $or : [
            {email},
            {username}
        ]
    })
    if(existingUser){
        return next(new ApiError(409, "User already exists with this email or username"));
    }
    else{
        const user = await User.create({
            username,
            email,
            password,
            role,
            isEmailVerified: false
        });

       const {unhashedToken, hashedToken, tokenExpiry} = await user.generateTempToken();
       user.emailVerificationToken = hashedToken;
       user.emailVerificationExpiry = tokenExpiry;

      await user.save({validateBeforeSave: false});
   
      await sendEmail({
        to: user?.email,
        subject: "Email Verification",
        mailgenContent: verificationMailTemplate(user.username, `${req.protocol}://${req.get("host")}/api/v1/auth/verify-email?token=${unhashedToken}`),
      })
         const createdUser = await User.findById(user._id).select("-password -refreshToken -emailVerificationToken -emailVerificationExpiry")

            if(!createdUser){
          return next(new ApiError(500, "Internal Server Error"));
          
      }
      return new ApiSuccess(201, "User created successfully", createdUser).send(res);
    }


   
});

export default registerUser;