import mongoose from "mongoose";
import referralRequestModel from "../models/ReferralRequest.js";
import userModel from "../models/userModel.js";
import notificationModel from "../models/Notification.js";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";

// Submit a new job referral request (Student)
export const createReferralRequest = async (req, res) => {
    try {
        const studentId = req.userId;
        const { alumniId, company, jobTitle, jobUrl, jobIdOrCode, pitch, resumeUrl: bodyResumeUrl } = req.body;

        if (!alumniId || !company || !jobTitle || !pitch) {
            return res.status(400).json({ success: false, message: "Please fill in all required fields." });
        }

        if (!mongoose.Types.ObjectId.isValid(alumniId)) {
            return res.status(400).json({ success: false, message: "Invalid alumni ID format." });
        }

        // Verify target alumni exists
        const alumni = await userModel.findById(alumniId);
        if (!alumni || alumni.role !== 'alumni') {
            return res.status(404).json({ success: false, message: "Selected alumni not found." });
        }

        // Fetch student details for notification
        const student = await userModel.findById(studentId);

        let finalResumeUrl = bodyResumeUrl || "";
        if (req.file) {
            finalResumeUrl = await uploadBufferToCloudinary(req.file.buffer, req.file.originalname, 'resumes') || "";
        }

        const referral = new referralRequestModel({
            studentId,
            alumniId,
            company,
            jobTitle,
            jobUrl: jobUrl || "",
            jobIdOrCode: jobIdOrCode || "",
            pitch,
            resumeUrl: finalResumeUrl
        });

        await referral.save();

        // Create live notification for Alumni
        await notificationModel.create({
            userId: alumniId,
            type: "referral",
            message: `${student ? student.name : "A student"} submitted a job referral request for ${jobTitle} at ${company}.`,
            link: "/alumni/referrals"
        });

        res.status(201).json({
            success: true,
            message: "Job referral request submitted successfully!",
            referral
        });
    } catch (error) {
        console.error("Error creating referral request:", error);
        res.status(500).json({ success: false, message: "Server error submitting referral request." });
    }
};

// Get referrals submitted by logged-in student
export const getStudentReferrals = async (req, res) => {
    try {
        const studentId = req.userId;
        const referrals = await referralRequestModel
            .find({ studentId })
            .populate("alumniId", "name email company currentRole photo linkedin photo")
            .sort({ createdAt: -1 });

        res.json({ success: true, referrals });
    } catch (error) {
        console.error("Error fetching student referrals:", error);
        res.status(500).json({ success: false, message: "Failed to fetch referral requests." });
    }
};

// Get referrals received by logged-in alumni
export const getAlumniReferrals = async (req, res) => {
    try {
        const alumniId = req.userId;
        const referrals = await referralRequestModel
            .find({ alumniId })
            .populate("studentId", "name email gradYear skills photo linkedin github")
            .sort({ createdAt: -1 });

        res.json({ success: true, referrals });
    } catch (error) {
        console.error("Error fetching alumni referrals:", error);
        res.status(500).json({ success: false, message: "Failed to fetch referral requests." });
    }
};

// Update referral status and add feedback (Alumni)
export const updateReferralStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, feedback } = req.body;
        const alumniId = req.userId;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid referral request ID format." });
        }

        if (!["accepted", "rejected", "pending"].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status value." });
        }

        const referral = await referralRequestModel.findById(id);
        if (!referral) {
            return res.status(404).json({ success: false, message: "Referral request not found." });
        }

        if (referral.alumniId.toString() !== alumniId.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized action." });
        }

        referral.status = status;
        if (feedback !== undefined) {
            referral.feedback = feedback;
        }
        await referral.save();

        // Notify student of status update
        await notificationModel.create({
            userId: referral.studentId,
            type: "referral",
            message: `Your job referral request for ${referral.jobTitle} at ${referral.company} was marked as ${status}.`,
            link: "/student/referrals"
        });

        res.json({
            success: true,
            message: `Referral request marked as ${status}.`,
            referral
        });
    } catch (error) {
        console.error("Error updating referral status:", error);
        res.status(500).json({ success: false, message: "Failed to update referral status." });
    }
};

// Cancel/Delete referral request (Student)
export const cancelReferralRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const studentId = req.userId;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid referral request ID format." });
        }

        const referral = await referralRequestModel.findById(id);
        if (!referral) {
            return res.status(404).json({ success: false, message: "Referral request not found." });
        }

        if (referral.studentId.toString() !== studentId.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized to cancel this request." });
        }

        await referralRequestModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Referral request cancelled." });
    } catch (error) {
        console.error("Error cancelling referral request:", error);
        res.status(500).json({ success: false, message: "Failed to cancel referral request." });
    }
};
