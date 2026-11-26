import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    otp: { type: String, required: true },
    purpose: { 
        type: String, 
        enum: ['signup', 'login_security', 'password_reset'], 
        default: 'signup' 
    },
    tempUserData: {
        name: { type: String },
        password: { type: String },
        role: { type: String, enum: ['student', 'alumni', 'admin'] },
        gradYear: { type: Number },
        company: { type: String }
    },
    createdAt: { type: Date, default: Date.now, expires: 600 } // Automatically deleted by MongoDB TTL index after 10 minutes (600s)
});

const otpModel = mongoose.models.otp || mongoose.model("otp", otpSchema);
export default otpModel;
