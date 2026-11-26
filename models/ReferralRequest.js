import mongoose from "mongoose";

const referralRequestSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    company: { type: String, required: true },
    jobTitle: { type: String, required: true },
    jobUrl: { type: String },
    jobIdOrCode: { type: String },
    pitch: { type: String, required: true },
    resumeUrl: { type: String },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    feedback: { type: String, default: "" },
}, { timestamps: true });

// Compound Database Indexes for optimized referral board queries
referralRequestSchema.index({ studentId: 1, status: 1 });
referralRequestSchema.index({ alumniId: 1, status: 1 });
referralRequestSchema.index({ company: 1, createdAt: -1 });

const referralRequestModel = mongoose.models.referralRequest || mongoose.model("referralRequest", referralRequestSchema);

export default referralRequestModel;
