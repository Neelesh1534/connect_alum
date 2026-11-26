import express from "express";
import authMiddleware from "../middleware/auth.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import { browseMentors, sendMessage, getMessages, bookAppointment, getStudentAppointments, joinAppointmentCall, getSmartMentorMatches, updateMatchPreferences } from "../controllers/studentController.js";
import { sendRequest, getMyRequests } from "../controllers/mentorshipController.js";
import { getEvents } from "../controllers/eventController.js";

const router = express.Router();

// Apply auth and role verification to all routes in this file
router.use(authMiddleware);
router.use(roleMiddleware(['student']));

// Existing core data
router.get("/dashboard-data", (req, res) => {
    res.json({ success: true, message: "Welcome to the Student Dashboard API" });
});

// Mentor Discovery, AI Matchmaking & Connectivity
router.get("/mentors", browseMentors);
router.get("/smart-matches", getSmartMentorMatches);
router.post("/match-preferences", updateMatchPreferences);
router.post("/connect-mentor", sendRequest); // Reusing proven mentorship logic
router.get("/connections", getMyRequests);

// Messaging
router.post("/message", sendMessage);
router.get("/messages/:alumniId", getMessages);

import upload from "../middleware/upload.js";

// Appointments & Voice Calls
router.post("/book-appointment", upload.fields([{ name: 'resume', maxCount: 1 }]), bookAppointment);
router.get("/appointments", getStudentAppointments);
router.post("/appointments/:id/join", joinAppointmentCall);

// Events
router.get("/events", getEvents);

export default router;
