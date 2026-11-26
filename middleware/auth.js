import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ success: false, message: "Not authorized. Please login." });
    }

    try {
        const token = authHeader.split(" ")[1];
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error("JWT_SECRET environment variable is not set");
            return res.status(500).json({ success: false, message: "Server misconfiguration: JWT_SECRET missing" });
        }
        const decoded = jwt.verify(token, secret);
        
        const user = await userModel.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ success: false, message: "User not found or deleted" });
        }

        req.userId = decoded.id;  // Store userId for further use (compatibility)
        req.user = user;          // Store full user for role checks
        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(401).json({ success: false, message: "Invalid or Expired Token. Please login again." });
    }
};

export default authMiddleware;
