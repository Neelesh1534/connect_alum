import express from "express";
import authMiddleware from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { actionLimiter } from "../middleware/rateLimiter.js";
import { mockBookingValidator, scorecardValidator } from "../middleware/validators.js";
import {
    bookMockSession,
    getStudentMockSessions,
    getAlumniMockSessions,
    updateMockSessionStatus,
    joinMockSessionCall,
    submitScorecard
} from "../controllers/mockSessionController.js";

const mockSessionRouter = express.Router();

mockSessionRouter.use(authMiddleware);

// Common / Shared Video Call Join Route
mockSessionRouter.post("/:id/join", joinMockSessionCall);

// Student routes
mockSessionRouter.post("/book", actionLimiter, upload.single("resume"), mockBookingValidator, bookMockSession);
mockSessionRouter.get("/student", getStudentMockSessions);

// Alumni routes
mockSessionRouter.get("/alumni", getAlumniMockSessions);
mockSessionRouter.patch("/:id/status", updateMockSessionStatus);
mockSessionRouter.post("/:id/scorecard", scorecardValidator, submitScorecard);

export default mockSessionRouter;
