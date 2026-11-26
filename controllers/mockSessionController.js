import mockSessionModel from "../models/MockSession.js";
import userModel from "../models/userModel.js";
import notificationModel from "../models/Notification.js";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";
import { 
    sendMockSessionBookingEmail, 
    sendAppointmentApprovalEmail, 
    sendVideoCallRequestEmail 
} from "../utils/email.js";

// Book a new Mock Interview or Resume Review session (Student)
export const bookMockSession = async (req, res) => {
    try {
        const studentId = req.userId;
        const {
            alumniId,
            sessionCategory,
            title,
            durationMinutes,
            date,
            time,
            targetRole,
            targetCompany,
            focusAreas,
            experienceLevel,
            resumeUrl: bodyResumeUrl
        } = req.body;

        if (!alumniId || !sessionCategory || !title || !date || !time || !targetRole || !focusAreas) {
            return res.status(400).json({ success: false, message: "Please fill in all required fields." });
        }

        const alumni = await userModel.findById(alumniId);
        if (!alumni || alumni.role !== 'alumni') {
            return res.status(404).json({ success: false, message: "Selected alumni not found." });
        }

        const student = await userModel.findById(studentId);

        let finalResumeUrl = bodyResumeUrl || "";
        if (req.file) {
            finalResumeUrl = await uploadBufferToCloudinary(req.file.buffer, req.file.originalname, 'resumes') || "";
        }

        const mockSession = new mockSessionModel({
            studentId,
            alumniId,
            sessionCategory,
            title,
            durationMinutes: durationMinutes ? parseInt(durationMinutes) : 45,
            date: new Date(date),
            time,
            preCallQuestionnaire: {
                targetRole,
                targetCompany: targetCompany || "",
                focusAreas,
                experienceLevel: experienceLevel || "Student / Entry Level",
                resumeUrl: finalResumeUrl
            }
        });

        await mockSession.save();

        // 1. In-app Notification for Alumni
        await notificationModel.create({
            userId: alumniId,
            type: "appointment",
            message: `${student ? student.name : "A student"} booked a ${title} session with pre-call details.`,
            link: "/alumni/mock-sessions"
        });

        // 2. Rich HTML Booking Email to Alumni
        if (alumni?.email) {
            await sendMockSessionBookingEmail(
                alumni.email,
                alumni.name,
                student?.name || 'Candidate',
                sessionCategory,
                date,
                time,
                title,
                mockSession.preCallQuestionnaire
            );
        }

        res.status(201).json({
            success: true,
            message: "Mock session booked successfully!",
            mockSession
        });
    } catch (error) {
        console.error("Error booking mock session:", error);
        res.status(500).json({ success: false, message: "Failed to book mock session." });
    }
};

// Get sessions for logged-in Student
export const getStudentMockSessions = async (req, res) => {
    try {
        const studentId = req.userId;
        const sessions = await mockSessionModel
            .find({ studentId })
            .populate("alumniId", "name email company currentRole photo linkedin")
            .sort({ date: 1, time: 1 });

        res.json({ success: true, sessions });
    } catch (error) {
        console.error("Error fetching student mock sessions:", error);
        res.status(500).json({ success: false, message: "Failed to fetch mock sessions." });
    }
};

// Get sessions for logged-in Alumni
export const getAlumniMockSessions = async (req, res) => {
    try {
        const alumniId = req.userId;
        const sessions = await mockSessionModel
            .find({ alumniId })
            .populate("studentId", "name email gradYear skills photo linkedin github")
            .sort({ date: 1, time: 1 });

        res.json({ success: true, sessions });
    } catch (error) {
        console.error("Error fetching alumni mock sessions:", error);
        res.status(500).json({ success: false, message: "Failed to fetch mock sessions." });
    }
};

// Update status or meeting link (Alumni)
export const updateMockSessionStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, meetingLink } = req.body;
        const alumniId = req.userId;

        const session = await mockSessionModel.findById(id).populate('studentId', 'name email').populate('alumniId', 'name email');
        if (!session) {
            return res.status(404).json({ success: false, message: "Mock session not found." });
        }

        if (session.alumniId._id.toString() !== alumniId.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized action." });
        }

        if (status) session.status = status;
        if (meetingLink !== undefined) {
            session.meetingLink = meetingLink;
        } else if ((status === 'scheduled' || status === 'approved') && !session.meetingLink) {
            session.meetingLink = `https://meet.jit.si/connectalum-mock-${session._id}`;
        }

        await session.save();

        // Notify Student via in-app notification
        await notificationModel.create({
            userId: session.studentId._id,
            type: "appointment",
            message: `Your ${session.title} session status was updated to ${session.status}.`,
            link: "/student/mock-sessions"
        });

        // If approved/scheduled, dispatch confirmation email to Student
        if ((status === 'scheduled' || status === 'approved') && session.studentId?.email) {
            await sendAppointmentApprovalEmail(
                session.studentId.email,
                session.studentId.name,
                session.alumniId.name,
                session.date,
                session.time,
                session.title || 'Mock Interview Session',
                session.meetingLink
            );
        }

        res.json({
            success: true,
            message: `Mock session status updated to ${session.status}.`,
            session
        });
    } catch (error) {
        console.error("Error updating mock session:", error);
        res.status(500).json({ success: false, message: "Failed to update mock session." });
    }
};

// Join mock session video call and notify peer (Student or Alumni)
export const joinMockSessionCall = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const session = await mockSessionModel.findById(id)
            .populate("studentId", "name email")
            .populate("alumniId", "name email");

        if (!session) {
            return res.status(404).json({ success: false, message: "Mock session not found." });
        }

        const isStudent = session.studentId?._id?.toString() === userId?.toString();
        const isAlumni = session.alumniId?._id?.toString() === userId?.toString();

        if (!isStudent && !isAlumni) {
            return res.status(403).json({ success: false, message: "Unauthorized." });
        }

        // Student can only join if session is scheduled
        if (isStudent && session.status !== 'scheduled') {
            return res.status(400).json({
                success: false,
                message: "This mock session has not yet been confirmed by the interviewer."
            });
        }

        // Ensure session has a meetingLink
        if (!session.meetingLink) {
            session.meetingLink = `https://meet.jit.si/connectalum-mock-${session._id}`;
            await session.save();
        }

        const callerName = isStudent ? session.studentId.name : session.alumniId.name;
        const targetUserId = isStudent ? session.alumniId._id : session.studentId._id;
        const redirectLink = isStudent ? "/alumni/mock-sessions" : "/student/mock-sessions";

        // 1. In-app Notification to peer
        await notificationModel.create({
            userId: targetUserId,
            type: "appointment",
            message: `🎥 ${callerName} joined the video call for "${session.title || 'Mock Interview'}"! Click to join.`,
            link: redirectLink
        });

        // 2. If student is joining, dispatch urgent HTML call alert email to Alumni
        if (isStudent && session.alumniId?.email) {
            await sendVideoCallRequestEmail(
                session.alumniId.email,
                session.alumniId.name,
                session.studentId.name,
                session.title || 'Mock Interview Session',
                session.meetingLink,
                'Mock Interview Session'
            );
        }

        res.json({
            success: true,
            message: "Joined video call room and notified mentor.",
            meetingLink: session.meetingLink,
            session
        });
    } catch (error) {
        console.error("Error joining mock session call:", error);
        res.status(500).json({ success: false, message: "Failed to join video call." });
    }
};

// Submit post-session scorecard (Alumni)
export const submitScorecard = async (req, res) => {
    try {
        const { id } = req.params;
        const alumniId = req.userId;
        const {
            overallRating,
            technicalScore,
            communicationScore,
            problemSolvingScore,
            resumeImpactScore,
            keyStrengths,
            areasForImprovement,
            verdict,
            detailedFeedback
        } = req.body;

        const session = await mockSessionModel.findById(id);
        if (!session) {
            return res.status(404).json({ success: false, message: "Mock session not found." });
        }

        if (session.alumniId.toString() !== alumniId.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized to submit scorecard." });
        }

        session.scorecard = {
            overallRating: overallRating ? parseInt(overallRating) : 5,
            technicalScore: technicalScore ? parseInt(technicalScore) : 4,
            communicationScore: communicationScore ? parseInt(communicationScore) : 4,
            problemSolvingScore: problemSolvingScore ? parseInt(problemSolvingScore) : 4,
            resumeImpactScore: resumeImpactScore ? parseInt(resumeImpactScore) : 4,
            keyStrengths: Array.isArray(keyStrengths) ? keyStrengths : (keyStrengths ? keyStrengths.split(',').map(s => s.trim()) : []),
            areasForImprovement: Array.isArray(areasForImprovement) ? areasForImprovement : (areasForImprovement ? areasForImprovement.split(',').map(s => s.trim()) : []),
            verdict: verdict || "good_progress_needs_practice",
            detailedFeedback: detailedFeedback || "",
            completedAt: new Date()
        };

        session.status = "completed";
        await session.save();

        // Notify Student of Scorecard completion
        await notificationModel.create({
            userId: session.studentId,
            type: "appointment",
            message: `Your feedback scorecard for ${session.title} is ready! Click to view your ratings & advice.`,
            link: "/student/mock-sessions"
        });

        res.json({
            success: true,
            message: "Feedback scorecard submitted successfully!",
            session
        });
    } catch (error) {
        console.error("Error submitting scorecard:", error);
        res.status(500).json({ success: false, message: "Failed to submit scorecard." });
    }
};
