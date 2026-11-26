import express from "express"
import { 
    loginUser, 
    registerUser, 
    sendSignupOtp, 
    verifySignupOtp, 
    resendOtp, 
    getProfile, 
    updateProfile, 
    uploadAudioIntro 
} from "../controllers/userController.js"
import authMiddleware from "../middleware/auth.js"
import { authLimiter } from "../middleware/rateLimiter.js"
import { registerValidator, loginValidator } from "../middleware/validators.js"

const userRouter = express.Router()

// Authentication & OTP Carrier endpoints
userRouter.post("/send-signup-otp", authLimiter, registerValidator, sendSignupOtp)
userRouter.post("/verify-signup-otp", authLimiter, verifySignupOtp)
userRouter.post("/resend-otp", authLimiter, resendOtp)
userRouter.post("/register", authLimiter, registerValidator, registerUser)
userRouter.post("/login", authLimiter, loginValidator, loginUser)

// Profile endpoints
userRouter.get("/profile", authMiddleware, getProfile)
userRouter.post("/update-profile", authMiddleware, updateProfile)
userRouter.post("/upload-audio-intro", authMiddleware, uploadAudioIntro)

export default userRouter;
