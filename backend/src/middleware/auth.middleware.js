import User from "../modal/user.modal.js";
import ApiError from "../utills/ApiError.js";
import asyncHandler from "../utills/asyncHandler.js";
import jwt from "jsonwebtoken";

const verifyJwtToken = asyncHandler(async (req, res, next) => {
    const accessToken =
        req.cookies?.accessToken ||
        req.headers?.authorization?.replace("Bearer ", "");
    if (!accessToken) {
        return next(new ApiError(401, "Unauthorized"));
    }
    const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(decoded._id);
    if (!user) {
        return next(new ApiError(401, "Unauthorized"));
    }
    req.user = user;
    next();
});
export default verifyJwtToken;
