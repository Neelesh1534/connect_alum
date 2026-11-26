import { body, validationResult } from 'express-validator';

// Middleware helper to handle validation results
export const validateInputs = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array()[0].msg,
            errors: errors.array()
        });
    }
    next();
};

// User Registration Validation Rules
export const registerValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Full name is required')
        .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters')
        .escape(),
    body('email')
        .trim()
        .notEmpty().withMessage('Email address is required')
        .isEmail().withMessage('Please provide a valid email address')
        .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false }),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('role')
        .optional()
        .isIn(['student', 'alumni', 'admin']).withMessage('Role must be one of: student, alumni, or admin'),
    validateInputs
];

// User Login Validation Rules
export const loginValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email address is required')
        .isEmail().withMessage('Please enter a valid email address')
        .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false }),
    body('password')
        .notEmpty().withMessage('Password is required'),
    validateInputs
];

// Referral Request Validation Rules
export const referralRequestValidator = [
    body('company')
        .trim()
        .notEmpty().withMessage('Company name is required')
        .isLength({ max: 100 }).withMessage('Company name is too long')
        .escape(),
    body('jobTitle')
        .trim()
        .notEmpty().withMessage('Job title is required')
        .isLength({ max: 100 }).withMessage('Job title is too long')
        .escape(),
    body('pitch')
        .trim()
        .notEmpty().withMessage('Personalized pitch note is required')
        .isLength({ min: 10, max: 2000 }).withMessage('Personalized pitch note must be between 10 and 2000 characters')
        .escape(),
    body('jobUrl')
        .optional({ checkFalsy: true })
        .isURL().withMessage('Job posting URL must be a valid web link'),
    validateInputs
];

// Mock Session Booking Validation Rules
export const mockBookingValidator = [
    body('alumniId')
        .notEmpty().withMessage('Target alumni mentor ID is required')
        .isMongoId().withMessage('Invalid alumni mentor ID format provided'),
    body('targetRole')
        .trim()
        .notEmpty().withMessage('Target role is required')
        .isLength({ max: 100 }).withMessage('Target role is too long')
        .escape(),
    body('focusAreas')
        .trim()
        .notEmpty().withMessage('Focus areas are required')
        .isLength({ min: 5, max: 1000 }).withMessage('Focus areas description must be between 5 and 1000 characters')
        .escape(),
    body('date')
        .notEmpty().withMessage('Preferred date is required'),
    body('time')
        .notEmpty().withMessage('Preferred time is required'),
    validateInputs
];

// Scorecard Submission Validation Rules
export const scorecardValidator = [
    body('overallRating')
        .isInt({ min: 1, max: 5 }).withMessage('Overall rating must be an integer between 1 and 5'),
    body('technicalScore')
        .optional()
        .isInt({ min: 1, max: 5 }).withMessage('Technical score must be between 1 and 5'),
    body('communicationScore')
        .optional()
        .isInt({ min: 1, max: 5 }).withMessage('Communication score must be between 1 and 5'),
    body('problemSolvingScore')
        .optional()
        .isInt({ min: 1, max: 5 }).withMessage('Problem solving score must be between 1 and 5'),
    body('resumeImpactScore')
        .optional()
        .isInt({ min: 1, max: 5 }).withMessage('Resume impact score must be between 1 and 5'),
    body('verdict')
        .notEmpty().withMessage('Hiring verdict is required')
        .isIn(['ready_for_onsite', 'good_progress_needs_practice', 'needs_significant_prep']).withMessage('Invalid hiring verdict option'),
    validateInputs
];
