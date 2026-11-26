import mongoose from "mongoose";

const mockSessionSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    sessionCategory: {
        type: String,
        enum: ["technical_mock", "behavioral_mock", "resume_audit", "career_strategy"],
        required: true
    },
    title: { type: String, required: true },
    durationMinutes: { type: Number, default: 45 },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // e.g., "15:00"
    meetingLink: { type: String, default: "" },
    reminderSent: { type: Boolean, default: false },
    status: {
        type: String,
        enum: ["pending", "scheduled", "completed", "cancelled", "declined"],
        default: "pending"
    },
    // Pre-Call Questionnaire filled out by Student when booking
    preCallQuestionnaire: {
        targetRole: { type: String, required: true },
        targetCompany: { type: String, default: "" },
        focusAreas: { type: String, required: true },
        experienceLevel: { type: String, default: "Student / Entry Level" },
        resumeUrl: { type: String, default: "" }
    },
    // Post-Session Feedback Scorecard completed by Alumni after the session
    scorecard: {
        overallRating: { type: Number, min: 1, max: 5 },
        technicalScore: { type: Number, min: 1, max: 5 },
        communicationScore: { type: Number, min: 1, max: 5 },
        problemSolvingScore: { type: Number, min: 1, max: 5 },
        resumeImpactScore: { type: Number, min: 1, max: 5 },
        keyStrengths: { type: [String], default: [] },
        areasForImprovement: { type: [String], default: [] },
        verdict: {
            type: String,
            enum: ["ready_for_onsite", "good_progress_needs_practice", "needs_significant_prep", "n_a"],
            default: "n_a"
        },
        detailedFeedback: { type: String, default: "" },
        completedAt: { type: Date }
    }
}, { timestamps: true });

// Compound Database Indexes for fast mock interview queries
mockSessionSchema.index({ studentId: 1, status: 1 });
mockSessionSchema.index({ alumniId: 1, status: 1 });
mockSessionSchema.index({ date: 1, time: 1 });
mockSessionSchema.index({ status: 1, reminderSent: 1, date: 1 });

const mockSessionModel = mongoose.models.mockSession || mongoose.model("mockSession", mockSessionSchema);

export default mockSessionModel;
