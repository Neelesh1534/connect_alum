import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    type: { type: String, enum: ["mentorship", "forum", "event", "system", "call", "appointment", "referral"], required: true },
    message: { type: String, required: true },
    link: { type: String },
    isRead: { type: Boolean, default: false }
}, { timestamps: true });

// Compound Database Index for optimized notification polling queries
notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 });

const notificationModel = mongoose.models.notification || mongoose.model("notification", notificationSchema);

export default notificationModel;
