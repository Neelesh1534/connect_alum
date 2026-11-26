import userModel from "../models/userModel.js";
import otpModel from "../models/otpModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import crypto from "crypto";
import { sendOtpEmail } from "../utils/email.js";

// Helper Function to Create JWT Token
const createToken = (id) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET environment variable is missing");
    }
    return jwt.sign({ id }, secret, { expiresIn: "7d" });
};

// Helper to escape regex special characters
const escapeRegex = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Helper to generate a secure 6-digit numeric OTP
const generate6DigitOtp = () => {
    return crypto.randomInt(100000, 1000000).toString();
};

// **🔹 Send Signup OTP (Account Registration)**
const sendSignupOtp = async (req, res) => {
    const { name, email, password, role, gradYear, company } = req.body;

    try {
        if (!name || !email || !password || !role) {
            return res.status(400).json({ success: false, message: "Name, email, password, and role are required." });
        }

        const cleanEmail = email.trim();
        const normalizedEmail = cleanEmail.toLowerCase();

        if (!validator.isEmail(cleanEmail)) {
            return res.status(400).json({ success: false, message: "Invalid email format." });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });
        }

        // Check if user already exists
        const exists = await userModel.findOne({
            $or: [
                { email: normalizedEmail },
                { email: { $regex: new RegExp(`^${escapeRegex(cleanEmail)}$`, 'i') } }
            ]
        });

        if (exists) {
            return res.status(400).json({ success: false, message: "User with this email already exists." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const otp = generate6DigitOtp();

        // Clear any old signup OTP for this email
        await otpModel.deleteMany({ email: normalizedEmail, purpose: 'signup' });

        const newOtpRecord = new otpModel({
            email: normalizedEmail,
            otp,
            purpose: 'signup',
            tempUserData: {
                name,
                password: hashedPassword,
                role,
                gradYear: gradYear ? Number(gradYear) : undefined,
                company: company || ""
            }
        });
        await newOtpRecord.save();

        // Send OTP via Email Carrier
        await sendOtpEmail({
            recipientEmail: normalizedEmail,
            recipientName: name,
            otp,
            purpose: 'signup',
            expiryMinutes: 10
        });

        res.status(200).json({
            success: true,
            message: `A 6-digit verification OTP has been sent to ${cleanEmail}.`
        });

    } catch (error) {
        console.error("Send Signup OTP Error:", error);
        res.status(500).json({ success: false, message: "Failed to send verification email: " + error.message });
    }
};

// **🔹 Verify Signup OTP & Complete Account Creation**
const verifySignupOtp = async (req, res) => {
    const { email, otp } = req.body;

    try {
        if (!email || !otp) {
            return res.status(400).json({ success: false, message: "Email and OTP are required." });
        }

        const cleanEmail = email.trim();
        const normalizedEmail = cleanEmail.toLowerCase();
        const cleanOtp = otp.toString().trim();

        const otpRecord = await otpModel.findOne({
            email: normalizedEmail,
            purpose: 'signup',
            otp: cleanOtp
        });

        if (!otpRecord) {
            return res.status(400).json({ success: false, message: "Invalid or expired OTP. Please request a new code." });
        }

        // Check if user got created in between
        const exists = await userModel.findOne({ email: normalizedEmail });
        if (exists) {
            await otpModel.deleteOne({ _id: otpRecord._id });
            return res.status(400).json({ success: false, message: "Account is already registered. Please sign in." });
        }

        const { name, password, role, gradYear, company } = otpRecord.tempUserData;

        const newUser = new userModel({
            name,
            email: normalizedEmail,
            password, // already hashed
            role,
            gradYear,
            company,
            isVerified: true,
            failedLoginAttempts: 0
        });
        await newUser.save();

        // Remove OTP record
        await otpModel.deleteOne({ _id: otpRecord._id });

        const token = createToken(newUser._id);
        res.status(201).json({
            success: true,
            token,
            role: newUser.role,
            message: "Account verified and registered successfully!"
        });

    } catch (error) {
        console.error("Verify Signup OTP Error:", error);
        res.status(500).json({ success: false, message: "Verification failed: " + error.message });
    }
};

// **🔹 Resend OTP**
const resendOtp = async (req, res) => {
    const { email, purpose = 'signup' } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required." });
        }

        const cleanEmail = email.trim();
        const normalizedEmail = cleanEmail.toLowerCase();

        if (purpose === 'signup') {
            const existingRecord = await otpModel.findOne({ email: normalizedEmail, purpose: 'signup' }).sort({ createdAt: -1 });
            if (!existingRecord || !existingRecord.tempUserData) {
                return res.status(400).json({ success: false, message: "No pending registration found. Please fill the signup form again." });
            }

            const newOtp = generate6DigitOtp();
            existingRecord.otp = newOtp;
            existingRecord.createdAt = new Date();
            await existingRecord.save();

            await sendOtpEmail({
                recipientEmail: normalizedEmail,
                recipientName: existingRecord.tempUserData.name || "User",
                otp: newOtp,
                purpose: 'signup',
                expiryMinutes: 10
            });

            return res.status(200).json({ success: true, message: `A new verification OTP has been sent to ${cleanEmail}.` });
        }

        if (purpose === 'login_security') {
            const user = await userModel.findOne({
                $or: [
                    { email: normalizedEmail },
                    { email: { $regex: new RegExp(`^${escapeRegex(cleanEmail)}$`, 'i') } }
                ]
            });

            if (!user) {
                return res.status(404).json({ success: false, message: "User not found." });
            }

            const newOtp = generate6DigitOtp();
            await otpModel.deleteMany({ email: normalizedEmail, purpose: 'login_security' });
            await new otpModel({ email: normalizedEmail, otp: newOtp, purpose: 'login_security' }).save();

            await sendOtpEmail({
                recipientEmail: normalizedEmail,
                recipientName: user.name || "User",
                otp: newOtp,
                purpose: 'login_security',
                expiryMinutes: 10
            });

            return res.status(200).json({ success: true, message: `A new security OTP has been sent to ${cleanEmail}.` });
        }

        res.status(400).json({ success: false, message: "Invalid OTP purpose specified." });

    } catch (error) {
        console.error("Resend OTP Error:", error);
        res.status(500).json({ success: false, message: "Failed to resend OTP: " + error.message });
    }
};

// **🔹 User Login with Rate-Limiting & Security OTP Check for >5 Failed Attempts**
const loginUser = async (req, res) => {
    const { email, password, otp } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please enter email and password" });
        }

        const cleanEmail = email.trim();
        const normalizedEmail = cleanEmail.toLowerCase();

        // Safe case-insensitive lookup supporting regex characters like '+'
        const user = await userModel.findOne({
            $or: [
                { email: normalizedEmail },
                { email: { $regex: new RegExp(`^${escapeRegex(cleanEmail)}$`, 'i') } }
            ]
        });

        if (!user) {
            return res.status(404).json({ success: false, message: "User doesn't exist" });
        }

        const failedAttempts = user.failedLoginAttempts || 0;

        // **🔥 High-Security Mode: 5 or more failed attempts**
        if (failedAttempts >= 5) {
            // Case A: User has NOT provided OTP yet -> send OTP and prompt on UI
            if (!otp) {
                const securityOtp = generate6DigitOtp();
                await otpModel.deleteMany({ email: normalizedEmail, purpose: 'login_security' });
                await new otpModel({ email: normalizedEmail, otp: securityOtp, purpose: 'login_security' }).save();

                await sendOtpEmail({
                    recipientEmail: normalizedEmail,
                    recipientName: user.name,
                    otp: securityOtp,
                    purpose: 'login_security',
                    expiryMinutes: 10
                });

                return res.status(200).json({
                    success: false,
                    requireOtp: true,
                    message: "Security alert: Multiple failed login attempts (>5). A 6-digit OTP has been sent to your email to verify your identity."
                });
            }

            // Case B: User has provided OTP -> verify OTP and password
            const cleanOtp = otp.toString().trim();
            const validOtpRecord = await otpModel.findOne({
                email: normalizedEmail,
                purpose: 'login_security',
                otp: cleanOtp
            });

            if (!validOtpRecord) {
                return res.status(400).json({
                    success: false,
                    requireOtp: true,
                    message: "Invalid or expired security OTP. Please request a new code."
                });
            }

            const isPasswordMatch = await bcrypt.compare(password, user.password);
            if (!isPasswordMatch) {
                return res.status(401).json({
                    success: false,
                    requireOtp: true,
                    message: "Invalid password. Please enter the correct password along with the OTP."
                });
            }

            // Authentication Successful: Reset failed attempts & clear OTP
            await otpModel.deleteOne({ _id: validOtpRecord._id });
            user.failedLoginAttempts = 0;
            await user.save();

            const token = createToken(user._id);
            return res.status(200).json({ success: true, token, role: user.role });
        }

        // **Standard Mode (< 5 failed attempts)**
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            user.failedLoginAttempts = failedAttempts + 1;
            await user.save();

            // If this wrong attempt triggered >= 5 attempts, immediately send OTP
            if (user.failedLoginAttempts >= 5) {
                const securityOtp = generate6DigitOtp();
                await otpModel.deleteMany({ email: normalizedEmail, purpose: 'login_security' });
                await new otpModel({ email: normalizedEmail, otp: securityOtp, purpose: 'login_security' }).save();

                await sendOtpEmail({
                    recipientEmail: normalizedEmail,
                    recipientName: user.name,
                    otp: securityOtp,
                    purpose: 'login_security',
                    expiryMinutes: 10
                });

                return res.status(200).json({
                    success: false,
                    requireOtp: true,
                    message: "Too many failed login attempts (5/5). A security verification OTP has been sent to your email."
                });
            }

            const attemptsLeft = 5 - user.failedLoginAttempts;
            return res.status(401).json({
                success: false,
                message: `Invalid credentials. (${attemptsLeft} attempt${attemptsLeft === 1 ? '' : 's'} remaining before OTP security lock)`
            });
        }

        // Successful password login -> reset counter
        if (user.failedLoginAttempts > 0) {
            user.failedLoginAttempts = 0;
            await user.save();
        }

        const token = createToken(user._id);
        res.status(200).json({ success: true, token, role: user.role });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ success: false, message: "Internal Server Error: " + error.message });
    }
};

// **🔹 Direct Registration (Legacy fallback)**
const registerUser = async (req, res) => {
    const { name, email, password, role, gradYear, company } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const cleanEmail = email.trim();
        const normalizedEmail = cleanEmail.toLowerCase();

        const exists = await userModel.findOne({
            $or: [
                { email: normalizedEmail },
                { email: { $regex: new RegExp(`^${escapeRegex(cleanEmail)}$`, 'i') } }
            ]
        });

        if (exists) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        if (!validator.isEmail(cleanEmail)) {
            return res.status(400).json({ success: false, message: "Invalid email format" });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role,
            gradYear,
            company,
            isVerified: true,
            failedLoginAttempts: 0
        });
        await newUser.save();

        const token = createToken(newUser._id);
        res.status(201).json({ success: true, token, role: newUser.role });

    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

// **🔹 Get User Profile**
const getProfile = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId).select("-password");
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// **🔹 Update User Profile**
const updateProfile = async (req, res) => {
    try {
        const { name, bio, skills, linkedin, github, experience, company, currentRole, location, audioIntroUrl } = req.body;
        await userModel.findByIdAndUpdate(req.userId, {
            name, bio, skills, linkedin, github, experience, company, currentRole, location, audioIntroUrl
        });
        res.json({ success: true, message: "Profile Updated" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// **🔹 Upload Audio Intro Clip**
const uploadAudioIntro = async (req, res) => {
    try {
        const { audioUrl } = req.body;
        const user = await userModel.findById(req.userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        user.audioIntroUrl = audioUrl || "";
        await user.save();

        res.json({ success: true, message: "Audio introduction updated successfully!", audioIntroUrl: user.audioIntroUrl });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { 
    loginUser, 
    registerUser, 
    sendSignupOtp, 
    verifySignupOtp, 
    resendOtp, 
    getProfile, 
    updateProfile, 
    uploadAudioIntro 
};

