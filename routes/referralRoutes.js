import express from "express";
import authMiddleware from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { actionLimiter } from "../middleware/rateLimiter.js";
import { referralRequestValidator } from "../middleware/validators.js";
import {
    createReferralRequest,
    getStudentReferrals,
    getAlumniReferrals,
    updateReferralStatus,
    cancelReferralRequest
} from "../controllers/referralController.js";

const referralRouter = express.Router();

// Apply authMiddleware to all routes
referralRouter.use(authMiddleware);

// Student routes
referralRouter.post("/request", actionLimiter, upload.single("resume"), referralRequestValidator, createReferralRequest);
referralRouter.get("/student", getStudentReferrals);
referralRouter.delete("/:id", cancelReferralRequest);

// Alumni routes
referralRouter.get("/alumni", getAlumniReferrals);
referralRouter.patch("/:id/status", updateReferralStatus);

export default referralRouter;
