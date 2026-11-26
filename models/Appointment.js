import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // E.g., "14:30"
    utcDateTime: { type: Date }, // Unified UTC ISO Date
    topic: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected", "completed"], default: "pending" },
    meetingLink: { type: String, default: "" }, // Will optionally be populated by alumni later
    // Pre-call reminder flag to prevent duplicate reminder emails
    reminderSent: { type: Boolean, default: false },
    // Resume attachment (base64 or URL, uploaded by student when booking)
    resumeUrl: { type: String, default: "" },
    resumeName: { type: String, default: "" },
    // Passport-size photo attachment
    passportPhotoUrl: { type: String, default: "" },
    passportPhotoName: { type: String, default: "" },
}, { timestamps: true });

// Compound Database Indexes for optimized lookups and conflict checks
appointmentSchema.index({ alumniId: 1, date: 1, time: 1 });
appointmentSchema.index({ alumniId: 1, status: 1 });
appointmentSchema.index({ studentId: 1, status: 1 });
appointmentSchema.index({ status: 1, reminderSent: 1, date: 1 });

const appointmentModel = mongoose.models.appointment || mongoose.model("appointment", appointmentSchema);

export default appointmentModel;

