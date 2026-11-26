import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

/**
 * Base email wrapper with glassmorphism-inspired, responsive styling
 */
const renderEmailLayout = ({ title, subtitle, badgeText, badgeColor = '#3b82f6', contentHtml, ctaText, ctaUrl, footerNote }) => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f3f4f6;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0b0f19; padding: 40px 15px;">
            <tr>
                <td align="center">
                    <table width="100%" max-width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: linear-gradient(180deg, #131b2e 0%, #0d121f 100%); border-radius: 16px; border: 1px solid #1e293b; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
                        <!-- Header Banner -->
                        <tr>
                            <td style="padding: 35px 35px 25px 35px; background: linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(147,51,234,0.15) 100%); border-bottom: 1px solid rgba(255,255,255,0.06); text-align: center;">
                                <div style="display: inline-block; padding: 6px 14px; background: rgba(59,130,246,0.15); border: 1px solid ${badgeColor}; border-radius: 999px; font-size: 12px; font-weight: 700; color: ${badgeColor}; letter-spacing: 0.5px; margin-bottom: 12px; text-transform: uppercase;">
                                    ${badgeText || 'ConnectAlum Notification'}
                                </div>
                                <h1 style="margin: 0 0 8px 0; font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                                    ${title}
                                </h1>
                                ${subtitle ? `<p style="margin: 0; font-size: 14px; color: #94a3b8; line-height: 1.5;">${subtitle}</p>` : ''}
                            </td>
                        </tr>

                        <!-- Body Content -->
                        <tr>
                            <td style="padding: 30px 35px; color: #cbd5e1; font-size: 15px; line-height: 1.6;">
                                ${contentHtml}

                                ${ctaText && ctaUrl ? `
                                <div style="text-align: center; margin: 32px 0 16px 0;">
                                    <a href="${ctaUrl}" target="_blank" style="display: inline-block; background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; font-size: 15px; font-weight: 700; border-radius: 10px; box-shadow: 0 4px 15px rgba(37,99,235,0.4); border: 1px solid rgba(255,255,255,0.15);">
                                        ${ctaText}
                                    </a>
                                </div>
                                ` : ''}

                                ${footerNote ? `
                                <p style="margin-top: 24px; font-size: 13px; color: #64748b; text-align: center; font-style: italic;">
                                    ${footerNote}
                                </p>
                                ` : ''}
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td style="padding: 20px 35px; background-color: #090d16; border-top: 1px solid #1e293b; text-align: center; font-size: 12px; color: #64748b;">
                                <p style="margin: 0 0 6px 0; font-weight: 600; color: #94a3b8;">ConnectAlum — University Alumni & Mentorship Network</p>
                                <p style="margin: 0;">You received this automated notification because an action was taken on your ConnectAlum account.</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
};

const sendMailSafely = async (mailOptions) => {
    if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@gmail.com' || !process.env.EMAIL_PASS) {
        console.warn(`\n⚠️ [ConnectAlum Email] EMAIL_USER/EMAIL_PASS not configured in .env. Simulated email to: ${mailOptions.to} | Subject: "${mailOptions.subject}"\n`);
        return true;
    }

    try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ [ConnectAlum Email] Email sent successfully to ${mailOptions.to} (${mailOptions.subject})`);
        return true;
    } catch (error) {
        console.error(`❌ [ConnectAlum Email] Error dispatching email to ${mailOptions.to}:`, error.message);
        return false;
    }
};

/**
 * 1. Student requests an appointment -> Send notification email to Alumni
 */
export const sendAppointmentEmail = async (mentorEmail, mentorName, studentName, date, time, topic, description) => {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const appUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const contentHtml = `
        <p style="margin-top: 0;">Hello <strong style="color: #ffffff;">${mentorName || 'Mentor'}</strong>,</p>
        <p>A student has requested a 1-on-1 mentorship appointment with you. Here are the details of the request:</p>
        
        <div style="background-color: #1a2234; border: 1px solid #2d3748; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #e2e8f0;">
                <tr>
                    <td width="35%" style="color: #94a3b8; font-weight: 600;">👨‍🎓 Student Name:</td>
                    <td style="color: #ffffff; font-weight: 700;">${studentName}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🎯 Topic:</td>
                    <td style="color: #60a5fa; font-weight: 600;">${topic}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">📅 Date & Time:</td>
                    <td style="color: #ffffff; font-weight: 700;">${formattedDate} at ${time}</td>
                </tr>
            </table>
            <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid #2d3748;">
                <span style="color: #94a3b8; font-size: 13px; font-weight: 600; display: block; margin-bottom: 6px;">📝 Agenda / Description:</span>
                <p style="margin: 0; font-size: 14px; color: #cbd5e1; background: #0f172a; padding: 12px; border-radius: 8px; white-space: pre-wrap;">${description || 'No agenda provided'}</p>
            </div>
        </div>
        <p>Please log in to your dashboard to accept or decline this session.</p>
    `;

    const html = renderEmailLayout({
        title: `New Mentorship Request`,
        subtitle: `${studentName} requested an appointment with you`,
        badgeText: `Appointment Request`,
        badgeColor: `#3b82f6`,
        contentHtml,
        ctaText: `Review & Manage Request`,
        ctaUrl: `${appUrl}/alumni/appointments`,
        footerNote: `Appointments can be managed anytime from your Alumni Appointments dashboard.`
    });

    return sendMailSafely({
        from: `"ConnectAlum Mentorship" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: mentorEmail,
        subject: `📅 New Appointment Request from ${studentName} — ${topic}`,
        html,
    });
};

/**
 * 2. Alumni approves appointment -> Send confirmation email with Video Room link to Student
 */
export const sendAppointmentApprovalEmail = async (studentEmail, studentName, mentorName, date, time, utcDateTime, topic, meetingLink) => {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const appUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const contentHtml = `
        <p style="margin-top: 0;">Hi <strong style="color: #ffffff;">${studentName}</strong>,</p>
        <p>Great news! Your mentorship appointment has been <strong style="color: #10b981;">approved</strong> by <strong style="color: #ffffff;">${mentorName}</strong>.</p>
        
        <div style="background-color: #1a2234; border: 1px solid rgba(16,185,129,0.3); border-radius: 12px; padding: 20px; margin: 20px 0;">
            <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #e2e8f0;">
                <tr>
                    <td width="35%" style="color: #94a3b8; font-weight: 600;">👨‍💼 Mentor:</td>
                    <td style="color: #ffffff; font-weight: 700;">${mentorName}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🎯 Topic:</td>
                    <td style="color: #60a5fa; font-weight: 600;">${topic}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">📅 Date & Time:</td>
                    <td style="color: #10b981; font-weight: 700;">${formattedDate} at ${time}</td>
                </tr>
            </table>
        </div>
        <p>When the session time arrives, you can join the call directly from your student dashboard or using the link below.</p>
    `;

    const html = renderEmailLayout({
        title: `Appointment Confirmed!`,
        subtitle: `${mentorName} accepted your appointment request`,
        badgeText: `Session Confirmed`,
        badgeColor: `#10b981`,
        contentHtml,
        ctaText: `Open Student Appointments`,
        ctaUrl: meetingLink || `${appUrl}/student/appointments`,
        footerNote: `We will also send you a quick reminder 5 minutes before your call.`
    });

    const mailOptions = {
        from: `"ConnectAlum Mentorship" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: studentEmail,
        subject: `🎉 Appointment Confirmed with ${mentorName} on ${formattedDate}`,
        html,
    };

    if (utcDateTime) {
        const startDate = new Date(utcDateTime);
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration
        const dtStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        const dtStart = startDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        const dtEnd = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        
        const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//ConnectAlum//EN
BEGIN:VEVENT
UID:${Date.now()}@connectalum.com
DTSTAMP:${dtStamp}
DTSTART:${dtStart}
DTEND:${dtEnd}
SUMMARY:Mentorship Call with ${mentorName}: ${topic}
DESCRIPTION:ConnectAlum Video Mentorship Session\nJoin URL: ${meetingLink}
URL:${meetingLink}
END:VEVENT
END:VCALENDAR`;

        mailOptions.attachments = [
            {
                filename: 'mentorship-session.ics',
                content: Buffer.from(icsContent, 'utf-8'),
                contentType: 'text/calendar'
            }
        ];
    }

    return sendMailSafely(mailOptions);
};

/**
 * 3. Student requests/joins video call -> Send urgent action email to Alumni
 */
export const sendVideoCallRequestEmail = async (mentorEmail, mentorName, studentName, topic, meetingLink, sessionType = 'Mentorship Appointment') => {
    const appUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const directJoinUrl = meetingLink || `${appUrl}/alumni/appointments`;

    const contentHtml = `
        <p style="margin-top: 0;">Hello <strong style="color: #ffffff;">${mentorName || 'Mentor'}</strong>,</p>
        <p style="font-size: 16px; color: #fbbf24; font-weight: 600;">
            🔔 Student <strong>${studentName}</strong> is waiting for you in the video call room!
        </p>
        
        <div style="background-color: #1a2234; border: 1px solid rgba(251,191,36,0.3); border-radius: 12px; padding: 20px; margin: 20px 0;">
            <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #e2e8f0;">
                <tr>
                    <td width="35%" style="color: #94a3b8; font-weight: 600;">👨‍🎓 Student:</td>
                    <td style="color: #ffffff; font-weight: 700;">${studentName}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">📌 Session:</td>
                    <td style="color: #60a5fa; font-weight: 600;">${sessionType} (${topic})</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">⚡ Status:</td>
                    <td style="color: #34d399; font-weight: 700;">Live Call Ready (Unlimited Duration)</td>
                </tr>
            </table>
        </div>
        <p>Please click the button below to join the video call room immediately with zero setup required.</p>
    `;

    const html = renderEmailLayout({
        title: `🎥 Video Call Started: Join Now`,
        subtitle: `${studentName} is ready in the meeting room`,
        badgeText: `Live Call Request`,
        badgeColor: `#f59e0b`,
        contentHtml,
        ctaText: `🎥 Join Video Call Now`,
        ctaUrl: directJoinUrl,
        footerNote: `Direct encrypted video call room powered by ConnectAlum HD video engine.`
    });

    return sendMailSafely({
        from: `"ConnectAlum Live Video" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: mentorEmail,
        subject: `🎥 URGENT: ${studentName} is waiting in the video call room for ${topic}`,
        html,
    });
};

/**
 * 4. Automated 5-Minute Pre-Call Reminder (Sent to both Student and Alumni)
 */
export const sendPreCallReminderEmail = async ({
    recipientEmail,
    recipientName,
    peerName,
    role = 'student', // 'student' | 'alumni'
    topic,
    scheduledTime,
    meetingLink,
    sessionType = 'Mentorship Session'
}) => {
    const isStudent = role === 'student';
    const peerRoleLabel = isStudent ? 'Mentor' : 'Student';

    const contentHtml = `
        <p style="margin-top: 0;">Hello <strong style="color: #ffffff;">${recipientName}</strong>,</p>
        
        <div style="background: linear-gradient(135deg, rgba(239,68,68,0.1) 0%, rgba(245,158,11,0.1) 100%); border: 1px solid rgba(245,158,11,0.4); border-radius: 12px; padding: 18px; text-align: center; margin: 18px 0;">
            <span style="font-size: 28px; display: block; margin-bottom: 6px;">⏰</span>
            <h3 style="margin: 0 0 6px 0; color: #fbbf24; font-size: 18px; font-weight: 800;">Starts in 5 Minutes (${scheduledTime})</h3>
            <p style="margin: 0; font-size: 13px; color: #cbd5e1;">Please prepare your microphone, camera, and join the room now.</p>
        </div>

        <div style="background-color: #1a2234; border: 1px solid #2d3748; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #e2e8f0;">
                <tr>
                    <td width="35%" style="color: #94a3b8; font-weight: 600;">${peerRoleLabel}:</td>
                    <td style="color: #ffffff; font-weight: 700;">${peerName}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🎯 Topic / Type:</td>
                    <td style="color: #60a5fa; font-weight: 600;">${topic} (${sessionType})</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🕒 Scheduled Time:</td>
                    <td style="color: #ffffff; font-weight: 700;">${scheduledTime}</td>
                </tr>
            </table>
        </div>

        <div style="background-color: #111827; border-left: 3px solid #3b82f6; padding: 12px 16px; border-radius: 6px; margin-top: 15px; font-size: 13px; color: #94a3b8;">
            💡 <strong>Quick Tip:</strong> Ensure a quiet environment and stable internet for the best 1-on-1 video call experience.
        </div>
    `;

    const html = renderEmailLayout({
        title: `Your Call Starts in 5 Minutes!`,
        subtitle: `1-on-1 ${sessionType} with ${peerName}`,
        badgeText: `⏰ 5-Min Reminder`,
        badgeColor: `#ef4444`,
        contentHtml,
        ctaText: `🎥 Enter Video Call Room Now`,
        ctaUrl: meetingLink,
        footerNote: `Direct high-speed video connection with unlimited call time.`
    });

    return sendMailSafely({
        from: `"ConnectAlum Call Reminders" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: recipientEmail,
        subject: `⏰ [5 Min Reminder] Your ${sessionType} with ${peerName} starts at ${scheduledTime}`,
        html,
    });
};

/**
 * 5. Mock Interview Session Email Helpers
 */
export const sendMockSessionBookingEmail = async (mentorEmail, mentorName, studentName, category, date, time, title, preCallQuestionnaire) => {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const appUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const contentHtml = `
        <p style="margin-top: 0;">Hello <strong style="color: #ffffff;">${mentorName || 'Mentor'}</strong>,</p>
        <p>A student has booked a <strong style="color: #8b5cf6;">${category?.replace('_', ' ')?.toUpperCase() || 'Mock Interview'}</strong> with you.</p>
        
        <div style="background-color: #1a2234; border: 1px solid #2d3748; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #e2e8f0;">
                <tr>
                    <td width="35%" style="color: #94a3b8; font-weight: 600;">👨‍🎓 Candidate:</td>
                    <td style="color: #ffffff; font-weight: 700;">${studentName}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🎯 Target Role:</td>
                    <td style="color: #a78bfa; font-weight: 600;">${preCallQuestionnaire?.targetRole || 'Not specified'} ${preCallQuestionnaire?.targetCompany ? `@ ${preCallQuestionnaire.targetCompany}` : ''}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">📅 Date & Time:</td>
                    <td style="color: #ffffff; font-weight: 700;">${formattedDate} at ${time}</td>
                </tr>
                <tr>
                    <td style="color: #94a3b8; font-weight: 600;">🔍 Focus Areas:</td>
                    <td style="color: #cbd5e1;">${preCallQuestionnaire?.focusAreas || 'General practice'}</td>
                </tr>
            </table>
        </div>
    `;

    const html = renderEmailLayout({
        title: `New Mock Interview Scheduled`,
        subtitle: `${studentName} booked a mock interview session with you`,
        badgeText: `Mock Interview`,
        badgeColor: `#8b5cf6`,
        contentHtml,
        ctaText: `View Mock Session Dashboard`,
        ctaUrl: `${appUrl}/alumni/mock-sessions`,
        footerNote: `Scorecard and feedback rubrics will be available right after the session.`
    });

    return sendMailSafely({
        from: `"ConnectAlum Mock Interviews" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: mentorEmail,
        subject: `🎯 New Mock Interview: ${studentName} (${preCallQuestionnaire?.targetRole || category})`,
        html,
    });
};

/**
 * 6. Email OTP Carrier for Account Verification & Login Rate-Limiting Protection
 */
export const sendOtpEmail = async ({
    recipientEmail,
    recipientName = 'User',
    otp,
    purpose = 'signup', // 'signup' | 'login_security' | 'password_reset'
    expiryMinutes = 10
}) => {
    const isSignup = purpose === 'signup';
    const isLoginSecurity = purpose === 'login_security';

    const title = isSignup 
        ? 'Verify Your Email Address' 
        : isLoginSecurity 
            ? 'Security Alert: Login OTP Verification' 
            : 'Your Verification Code';

    const subtitle = isSignup
        ? `Welcome to ConnectAlum! Use the verification code below to activate your account.`
        : isLoginSecurity
            ? `Multiple failed login attempts were detected on your account. Please use the OTP below to authenticate safely.`
            : `Please use the one-time password below to complete your request.`;

    const badgeText = isSignup ? '🔐 Email Verification' : '🛡️ Security Verification';
    const badgeColor = isLoginSecurity ? '#ef4444' : '#2563eb';

    const contentHtml = `
        <p style="margin-top: 0;">Hello <strong style="color: #ffffff;">${recipientName}</strong>,</p>
        <p>${subtitle}</p>

        <!-- OTP Code Highlight Box -->
        <div style="background: linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(147,51,234,0.12) 100%); border: 1.5px solid ${badgeColor}; border-radius: 16px; padding: 28px 20px; text-align: center; margin: 28px 0;">
            <span style="font-size: 13px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 10px;">Your 6-Digit Verification Code</span>
            <div style="font-size: 38px; font-weight: 900; letter-spacing: 8px; color: #ffffff; font-family: 'Courier New', Courier, monospace; text-shadow: 0 2px 10px rgba(0,0,0,0.5);">
                ${otp}
            </div>
            <p style="margin: 12px 0 0 0; font-size: 13px; color: #f59e0b; font-weight: 600;">
                ⏳ Valid for the next ${expiryMinutes} minutes
            </p>
        </div>

        <div style="background-color: #111827; border-left: 3px solid ${badgeColor}; padding: 12px 16px; border-radius: 6px; margin-top: 20px; font-size: 13px; color: #94a3b8; line-height: 1.5;">
            🔒 <strong>Security Tip:</strong> Never share this OTP with anyone. ConnectAlum staff will never ask for your verification code or password.
        </div>
    `;

    const html = renderEmailLayout({
        title,
        subtitle: `One-Time Password (OTP) for ${recipientEmail}`,
        badgeText,
        badgeColor,
        contentHtml,
        footerNote: `If you did not request this verification code, please ignore this email or secure your account.`
    });

    return sendMailSafely({
        from: `"ConnectAlum Security" <${process.env.EMAIL_USER || 'no-reply@connectalum.edu'}>`,
        to: recipientEmail,
        subject: `${isLoginSecurity ? '🚨 [Security Alert] ' : '🔐 '}Your ConnectAlum OTP: ${otp}`,
        html,
    });
};

