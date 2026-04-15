import User from "../modal/user.modal.js";
import ApiSuccess from "../utills/ApiSuccess.js";
import ApiError from "../utills/ApiError.js";
import asyncHandler from "../utills/asyncHandler.js";
import sendEmail from "../utills/sendMail.js";
import {verificationMailTemplate, forgotPasswordMailTemplate} from "../utills/mailTemplates.js";


const generateAccessAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });
        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating tokens");
    }
};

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

const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return next(new ApiError(401, "Invalid email or password"));
    }

    const isPasswordCorrect = await user.isPasswordCorrect(password);
    if (!isPasswordCorrect) {
        return next(new ApiError(401, "Invalid email or password"));
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);

    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry -forgotPasswordToken -forgotPasswordExpiry"
    );

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, cookieOptions)
        .cookie("refreshToken", refreshToken, cookieOptions)
        .json({
            success: true,
            statusCode: 200,
            message: "Login successful",
            data: { user: loggedInUser, accessToken, refreshToken },
        });
});

const logout = asyncHandler(async (req, res, next) => {
    await User .findByIdAndUpdate(
    req.user._id,{
      $set: {
        refreshToken: null,
      },
 
    },
    {
        new: true,
    }
      
)
const option = {
  httpOnly: true,
  secure: true
}

return res
  .status(200)
  .clearCookie("accessToken", option)
  .clearCookie("refreshToken", option)
  .json({
    success: true,
    statusCode: 200,
    message: "Logout successful",
  });
 
});

export default registerUser;
export { login, logout };