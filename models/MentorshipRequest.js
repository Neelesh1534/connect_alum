import mongoose from "mongoose";

const mentorshipRequestSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

// Compound Database Indexes for optimized connection status lookups
mentorshipRequestSchema.index({ studentId: 1, alumniId: 1, status: 1 });
mentorshipRequestSchema.index({ alumniId: 1, status: 1 });
mentorshipRequestSchema.index({ studentId: 1, status: 1 });

const mentorshipRequestModel = mongoose.models.mentorshipRequest || mongoose.model("mentorshipRequest", mentorshipRequestSchema);

export default mentorshipRequestModel;

