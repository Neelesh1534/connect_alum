import mongoose from "mongoose";

const jobPostSchema = new mongoose.Schema(
    {
        title:       { type: String, required: true },
        company:     { type: String, required: true },
        role:        { type: String, default: "" },
        description: { type: String, default: "" },
        location:    { type: String, default: "Remote" },
        salary:      { type: String, default: "Competitive" },
        skillsRequired: { type: [String], default: [] },
        experienceRequired: { type: String, default: "0-2 YOE / Entry Level" },
        applyLink:   { type: String, default: "" },
        type:        { type: String, enum: ["Job", "Internship", "Referral"], default: "Job" },
        postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        posterName:  { type: String, default: "" },
    },
    { timestamps: true }
);

// Compound Database Indexes for fast job & internship board queries
jobPostSchema.index({ type: 1, createdAt: -1 });
jobPostSchema.index({ company: 1 });

const JobPost = mongoose.models.JobPost || mongoose.model("JobPost", jobPostSchema);
export default JobPost;
