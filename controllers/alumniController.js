import mongoose from "mongoose";
import userModel from "../models/userModel.js";

// Helper to escape regex special characters
const escapeRegex = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getAlumni = async (req, res) => {
    try {
        const { company, role, skills, gradYear, location, search } = req.query;
        let query = { role: "alumni" };

        if (company) query.company = { $regex: escapeRegex(company.trim()), $options: "i" };
        if (role) query.currentRole = { $regex: escapeRegex(role.trim()), $options: "i" };
        if (gradYear) query.gradYear = Number(gradYear);
        if (location) query.location = { $regex: escapeRegex(location.trim()), $options: "i" };
        if (skills) query.skills = { $in: skills.split(",").map(s => s.trim()) };

        if (search) {
            const safeSearch = escapeRegex(search.trim());
            query.$or = [
                { name: { $regex: safeSearch, $options: "i" } },
                { company: { $regex: safeSearch, $options: "i" } },
                { currentRole: { $regex: safeSearch, $options: "i" } },
                { skills: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const alumni = await userModel.find(query).select("-password");
        res.json({ success: true, alumni });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getAlumniById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid alumnus ID format" });
        }

        const alumnus = await userModel.findById(id).select("-password");
        if (!alumnus) return res.status(404).json({ success: false, message: "Alumnus not found" });
        res.json({ success: true, alumnus });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { getAlumni, getAlumniById };
