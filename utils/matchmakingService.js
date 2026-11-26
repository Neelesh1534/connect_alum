/**
 * AI-Powered Smart Matchmaking Algorithm for ConnectAlum
 * Calculates compatibility percentages between a Student and Alumni mentors.
 */

export const calculateMentorMatches = (student, alumniList) => {
    if (!student || !Array.isArray(alumniList)) return [];

    const studentSkills = (student.skills || []).map(s => s.toLowerCase().trim());
    const studentDept = (student.department || "").toLowerCase().trim();

    // Extract target role keywords from student bio/headline if present
    const studentBio = (student.bio || "").toLowerCase();
    const studentHeadline = (student.headline || "").toLowerCase();

    return alumniList.map(alumni => {
        let score = 0;
        const reasons = [];

        const alumniSkills = (alumni.skills || []).map(s => s.toLowerCase().trim());
        const alumniRole = (alumni.currentRole || alumni.headline || "").toLowerCase().trim();
        const alumniCompany = (alumni.company || "").toLowerCase().trim();
        const alumniDept = (alumni.department || "").toLowerCase().trim();

        // 1. Skill Overlap Scoring (Weight: 35 points)
        if (studentSkills.length > 0 && alumniSkills.length > 0) {
            const overlapping = studentSkills.filter(skill =>
                alumniSkills.some(as => as.includes(skill) || skill.includes(as))
            );

            if (overlapping.length > 0) {
                const skillRatio = Math.min(overlapping.length / Math.max(studentSkills.length, 1), 1);
                const skillPoints = Math.round(skillRatio * 35);
                score += skillPoints;
                reasons.push(`${overlapping.length} Overlapping Skills (${overlapping.slice(0, 3).join(', ')})`);
            }
        } else if (alumniSkills.length > 0) {
            score += 15; // Base skill availability score
        }

        // 2. Target Role & Expertise Alignment (Weight: 25 points)
        if (alumniRole) {
            const roleMatch = studentSkills.some(skill => alumniRole.includes(skill)) ||
                (studentBio && studentBio.includes(alumniRole)) ||
                (studentHeadline && studentHeadline.includes(alumniRole));

            if (roleMatch) {
                score += 25;
                reasons.push(`Direct Role Match: ${alumni.currentRole || 'Industry Specialist'}`);
            } else {
                score += 10; // Base role score
            }
        }

        // 3. Target Company / Industry Scoring (Weight: 20 points)
        if (alumniCompany) {
            if (studentBio.includes(alumniCompany) || studentHeadline.includes(alumniCompany)) {
                score += 20;
                reasons.push(`Target Company Match: ${alumni.company}`);
            } else {
                score += 15;
            }
        }

        // 4. Academic Department Match (Weight: 10 points)
        if (studentDept && alumniDept && studentDept === alumniDept) {
            score += 10;
            reasons.push(`Shared Department: ${alumni.department}`);
        }

        // 5. Activity & Rating Boost (Weight: 10 points)
        const rating = alumni.averageRating || 5.0;
        if (rating >= 4.5) {
            score += 10;
            reasons.push(`Top Rated Mentor (${rating} ★)`);
        }

        // Normalize final score between 65% and 99% for a realistic AI matching experience
        const matchPercentage = Math.min(Math.max(score, 65), 99);

        return {
            ...alumni.toObject ? alumni.toObject() : alumni,
            matchScore: score,
            matchPercentage,
            matchReasons: reasons.length > 0 ? reasons : ["High Community Engagement"]
        };
    }).sort((a, b) => b.matchScore - a.matchScore);
};
