import userModel from "../models/userModel.js";
import mentorshipRequestModel from "../models/MentorshipRequest.js";
import messageModel from "../models/Message.js";
import appointmentModel from "../models/Appointment.js";
import { sendAppointmentEmail, sendVideoCallRequestEmail } from "../utils/email.js";
import { createNotification } from "./notificationController.js";
import { uploadToCloudinary, uploadBufferToCloudinary } from "../utils/cloudinary.js";
import { calculateMentorMatches } from "../utils/matchmakingService.js";

// Helper: Verify if a mentor connection is officially accepted
const isConnected = async (studentId, alumniId) => {
    const connection = await mentorshipRequestModel.findOne({
        studentId,
        alumniId,
        status: "accepted" // Connection must be approved
    });
    return !!connection;
};

// 1. Fetch all Alumni to browse (augmented with AI Match scores)
export const browseMentors = async (req, res) => {
    try {
        const student = await userModel.findById(req.userId);
        const alumniList = await userModel.find({ role: "alumni" }).select("-password");
        
        // Calculate AI Match scores for student
        const mentors = calculateMentorMatches(student, alumniList);
        
        // Also fetch the current user's connections so the UI knows who they are connected to
        const connections = await mentorshipRequestModel.find({ studentId: req.userId });
        
        res.json({ success: true, mentors, connections });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Fetch Top AI Smart Matches specifically
export const getSmartMentorMatches = async (req, res) => {
    try {
        const student = await userModel.findById(req.userId);
        const alumniList = await userModel.find({ role: "alumni" }).select("-password");

        const matchedMentors = calculateMentorMatches(student, alumniList);
        const topMatches = matchedMentors.slice(0, 5);

        res.json({ success: true, topMatches });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Matchmaking Preferences (Student)
export const updateMatchPreferences = async (req, res) => {
    try {
        const { skills, headline, bio, department } = req.body;
        const student = await userModel.findById(req.userId);

        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found." });
        }

        if (skills) student.skills = skills;
        if (headline) student.headline = headline;
        if (bio) student.bio = bio;
        if (department) student.department = department;

        await student.save();

        res.json({ success: true, message: "Matchmaking preferences updated!", student });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Send Message to Connected Mentor (supports text + document attachment)
export const sendMessage = async (req, res) => {
    try {
        const { receiverId, content, fileUrl, fileName, fileType } = req.body;
        const senderId = req.userId;

        // Must have either text or a file
        if (!content?.trim() && !fileUrl) {
            return res.status(400).json({ success: false, message: "Message must have content or a file attachment." });
        }

        // Security: Ensure they are actually connected
        const connected = await isConnected(senderId, receiverId);
        if (!connected) {
            return res.status(403).json({ success: false, message: "You can only message mentors who have accepted your connection request." });
        }

        // Upload file attachment to Cloudinary (handles base64 data URLs)
        const savedFileUrl = await uploadToCloudinary(fileUrl, 'messages') || fileUrl || "";

        const newMessage = new messageModel({
            sender: senderId,
            receiver: receiverId,
            content: content?.trim() || "",
            fileUrl: savedFileUrl || "",
            fileName: fileName || "",
            fileType: fileType || "",
        });
        await newMessage.save();

        res.json({ success: true, message: "Message sent successfully", data: newMessage });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Fetch Messages with a specific mentor
export const getMessages = async (req, res) => {
    try {
        const { alumniId } = req.params;
        const studentId = req.userId;

        const messages = await messageModel.find({
            $or: [
                { sender: studentId, receiver: alumniId },
                { sender: alumniId, receiver: studentId }
            ]
        }).sort({ timestamp: 1 });

        res.json({ success: true, messages });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Book an Appointment (supports optional resume attachment)
export const bookAppointment = async (req, res) => {
    try {
        const { alumniId, date, time, utcDateTime, topic, description } = req.body;
        const studentId = req.userId;

        if (!alumniId || !date || !time || !topic || !description) {
            return res.status(400).json({ 
                success: false, 
                message: "Please fill in all required fields (Mentor, Date, Time, Topic, Description)." 
            });
        }

        const mentor = await userModel.findById(alumniId);
        if (!mentor || mentor.role !== 'alumni') {
            return res.status(404).json({ success: false, message: "Selected alumni mentor not found." });
        }

        // Auto-establish mentorship connection if not already present
        const existingConnection = await mentorshipRequestModel.findOne({ studentId, alumniId });
        if (!existingConnection) {
            await mentorshipRequestModel.create({
                studentId,
                alumniId,
                status: "accepted",
                note: `Connected via appointment request: ${topic}`
            });
        }

        // --- Validations & Double-Booking Check ---
        const appointmentDateObj = new Date(date);
        if (isNaN(appointmentDateObj.getTime())) {
            return res.status(400).json({ success: false, message: "Invalid date format provided." });
        }

        const nowDay = new Date();
        nowDay.setHours(0, 0, 0, 0);
        const bookingDay = new Date(appointmentDateObj);
        bookingDay.setHours(0, 0, 0, 0);

        if (bookingDay < nowDay) {
            return res.status(400).json({ success: false, message: "Cannot book appointments for past dates." });
        }

        // Standardize start & end of day in UTC for accurate date range querying
        const startOfDay = new Date(appointmentDateObj);
        startOfDay.setUTCHours(0, 0, 0, 0);

        const endOfDay = new Date(appointmentDateObj);
        endOfDay.setUTCHours(23, 59, 59, 999);

        // Check for conflicting pending or approved appointments for this alumni
        let conflictQuery = {
            alumniId,
            status: { $in: ['pending', 'approved'] }
        };

        if (utcDateTime) {
            const requestedTime = new Date(utcDateTime);
            const thirtyMinsBefore = new Date(requestedTime.getTime() - 29 * 60000);
            const thirtyMinsAfter = new Date(requestedTime.getTime() + 29 * 60000);
            conflictQuery.utcDateTime = { $gte: thirtyMinsBefore, $lte: thirtyMinsAfter };
        } else {
            conflictQuery.date = { $gte: startOfDay, $lte: endOfDay };
            conflictQuery.time = time;
        }

        const conflict = await appointmentModel.findOne(conflictQuery);
        if (conflict) {
            return res.status(400).json({ success: false, message: "This mentor already has an appointment booked or pending for this date and time slot." });
        }
        // ------------------------------------------

        // Handle File Uploads
        let resumeUrl = "";
        let resumeName = req.body.resumeName || "";
        if (req.files && req.files.resume) {
            resumeUrl = (await uploadBufferToCloudinary(req.files.resume[0].buffer, req.files.resume[0].originalname, 'resumes')) || "";
            resumeName = req.files.resume[0].originalname;
        } else if (req.file) {
            resumeUrl = (await uploadBufferToCloudinary(req.file.buffer, req.file.originalname, 'resumes')) || "";
            resumeName = req.file.originalname;
        } else if (req.body.resumeUrl) {
            resumeUrl = (await uploadToCloudinary(req.body.resumeUrl, 'resumes')) || req.body.resumeUrl;
        }

        let passportPhotoUrl = "";
        let passportPhotoName = req.body.passportPhotoName || "";
        if (req.files && req.files.passportPhoto) {
            passportPhotoUrl = await uploadBufferToCloudinary(req.files.passportPhoto[0].buffer, req.files.passportPhoto[0].originalname, 'photos') || "";
            passportPhotoName = req.files.passportPhoto[0].originalname;
        } else if (req.body.passportPhotoUrl) {
            passportPhotoUrl = await uploadToCloudinary(req.body.passportPhotoUrl, 'photos') || "";
        }

        const newAppointment = new appointmentModel({
            studentId,
            alumniId,
            date: startOfDay,
            time,
            utcDateTime,
            topic,
            description,
            resumeUrl,
            resumeName,
            passportPhotoUrl,
            passportPhotoName
        });
        await newAppointment.save();

        // Email Notification Logic
        const student = await userModel.findById(studentId);
        if (mentor && mentor.email) {
            sendAppointmentEmail(
                mentor.email,
                mentor.name,
                student ? student.name : 'Student',
                date,
                time,
                topic,
                description
            ).catch(err => console.error("Error sending mentor appointment email:", err));
        }

        // Create in-app notification for the Alumni
        if (student) {
            const notifMsg = `📅 ${student.name} requested an appointment for ${topic}.`;
            await createNotification(alumniId, 'appointment', notifMsg, '/alumni/appointments');
        }

        res.json({ success: true, message: "Appointment booked successfully. The mentor has been notified." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 5. Get Student's Appointments
export const getStudentAppointments = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({ studentId: req.userId }).populate("alumniId", "name company email");
        res.json({ success: true, appointments });
    } catch (error) {
        console.error("Error fetching student appointments:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * POST /api/student/appointments/:id/join
 * Student clicks join video call -> Guard approval, notify alumni via in-app notification & urgent HTML email
 */
export const joinAppointmentCall = async (req, res) => {
    try {
        const studentId = req.userId;
        const appointmentId = req.params.id;

        const appointment = await appointmentModel.findOne({ _id: appointmentId, studentId }).populate('alumniId', 'name email');
        if (!appointment) {
            return res.status(404).json({ success: false, message: "Appointment not found." });
        }

        // Student can only join/request call if appointment is approved by Alumni
        if (appointment.status !== 'approved') {
            return res.status(400).json({ 
                success: false, 
                message: "Video call is only accessible after the mentor approves this appointment." 
            });
        }

        const student = await userModel.findById(studentId);
        
        // Ensure meeting link exists
        const meetingLink = appointment.meetingLink || `https://meet.jit.si/connectalum-${appointment._id}`;
        if (!appointment.meetingLink) {
            appointment.meetingLink = meetingLink;
            await appointment.save();
        }

        // 1. In-app Notification to Alumni
        await createNotification(
            appointment.alumniId._id,
            'call',
            `📞 Student ${student.name} is waiting in the video call room for "${appointment.topic}". Join now!`,
            '/alumni/appointments'
        );

        // 2. High-priority Instant HTML Email to Alumni
        if (appointment.alumniId?.email) {
            await sendVideoCallRequestEmail(
                appointment.alumniId.email,
                appointment.alumniId.name,
                student.name,
                appointment.topic,
                meetingLink,
                '1-on-1 Mentorship Appointment'
            );
        }

        res.json({ 
            success: true, 
            message: "Mentor notified via instant email and notification alert.",
            meetingLink 
        });
    } catch (error) {
        console.error("Error notifying alumni of call join:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
