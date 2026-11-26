import userModel from '../models/userModel.js';
import appointmentModel from '../models/Appointment.js';
import mockSessionModel from '../models/MockSession.js';
import notificationModel from '../models/Notification.js';
import { sendPreCallReminderEmail } from './email.js';

let cronInterval = null;
let isRunning = false;

/**
 * Parses appointment date and time string ("HH:mm", "H:mm", "HH:mm AM/PM") into a single Date object.
 */
export const parseSessionDateTime = (dateVal, timeStr) => {
    try {
        if (!dateVal || !timeStr) return null;
        
        let year, month, day;
        if (dateVal instanceof Date) {
            year = dateVal.getUTCFullYear();
            month = dateVal.getUTCMonth();
            day = dateVal.getUTCDate();
        } else if (typeof dateVal === 'string' && dateVal.includes('-')) {
            const parts = dateVal.split('T')[0].split('-');
            year = parseInt(parts[0], 10);
            month = parseInt(parts[1], 10) - 1;
            day = parseInt(parts[2], 10);
        } else {
            const b = new Date(dateVal);
            year = b.getUTCFullYear();
            month = b.getUTCMonth();
            day = b.getUTCDate();
        }

        const cleanTime = String(timeStr).trim();
        const isPM = /pm/i.test(cleanTime);
        const isAM = /am/i.test(cleanTime);
        
        const timeDigits = cleanTime.replace(/[^0-9:]/g, '');
        const [hStr, mStr] = timeDigits.split(':');
        let hours = parseInt(hStr, 10);
        const minutes = parseInt(mStr || '0', 10);

        if (isNaN(hours) || isNaN(minutes)) return null;

        if (isPM && hours < 12) hours += 12;
        if (isAM && hours === 12) hours = 0;

        return new Date(year, month, day, hours, minutes, 0, 0);
    } catch (e) {
        return null;
    }
};

/**
 * Scans MongoDB for approved appointments & scheduled mock sessions starting in ~5 minutes
 * and dispatches rich HTML reminder emails + in-app notifications.
 */
export const checkAndSendUpcomingReminders = async () => {
    if (isRunning) return;
    isRunning = true;

    try {
        const now = new Date();

        // 1. Scan Approved Appointments
        const pendingAppointments = await appointmentModel.find({
            status: 'approved',
            reminderSent: { $ne: true }
        }).populate('studentId', 'name email').populate('alumniId', 'name email');

        for (const app of pendingAppointments) {
            const scheduledDate = parseSessionDateTime(app.date, app.time);
            if (!scheduledDate) continue;

            const diffMinutes = (scheduledDate.getTime() - now.getTime()) / (1000 * 60);

            // Trigger reminder if session starts within the next 6 minutes (or up to 3 min after start)
            if (diffMinutes <= 6.0 && diffMinutes >= -3.0) {
                const meetingLink = app.meetingLink || `https://meet.jit.si/connectalum-${app._id}`;
                const scheduledTimeDisplay = `${app.time} (${new Date(app.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })})`;

                // Dispatch Email to Student
                if (app.studentId?.email) {
                    await sendPreCallReminderEmail({
                        recipientEmail: app.studentId.email,
                        recipientName: app.studentId.name,
                        peerName: app.alumniId?.name || 'Mentor',
                        role: 'student',
                        topic: app.topic,
                        scheduledTime: scheduledTimeDisplay,
                        meetingLink,
                        sessionType: '1-on-1 Mentorship'
                    });
                }

                // Dispatch Email to Alumni
                if (app.alumniId?.email) {
                    await sendPreCallReminderEmail({
                        recipientEmail: app.alumniId.email,
                        recipientName: app.alumniId.name,
                        peerName: app.studentId?.name || 'Student',
                        role: 'alumni',
                        topic: app.topic,
                        scheduledTime: scheduledTimeDisplay,
                        meetingLink,
                        sessionType: '1-on-1 Mentorship'
                    });
                }

                // In-App Notification for Student
                if (app.studentId?._id) {
                    await notificationModel.create({
                        userId: app.studentId._id,
                        type: 'appointment',
                        message: `⏰ Reminder: Your 1-on-1 session with ${app.alumniId?.name || 'Mentor'} starts in 5 minutes!`,
                        link: '/student/appointments'
                    });
                }

                // In-App Notification for Alumni
                if (app.alumniId?._id) {
                    await notificationModel.create({
                        userId: app.alumniId._id,
                        type: 'appointment',
                        message: `⏰ Reminder: Your mentorship session with ${app.studentId?.name || 'Student'} starts in 5 minutes!`,
                        link: '/alumni/appointments'
                    });
                }

                // Mark reminder as sent so it won't fire again
                app.reminderSent = true;
                if (!app.meetingLink) app.meetingLink = meetingLink;
                await app.save();

                console.log(`⏰ [ReminderCron] 5-minute pre-call reminder sent for Appointment #${app._id} (${app.studentId?.name} & ${app.alumniId?.name})`);
            }
        }

        // 2. Scan Scheduled Mock Sessions
        const pendingMockSessions = await mockSessionModel.find({
            status: 'scheduled',
            reminderSent: { $ne: true }
        }).populate('studentId', 'name email').populate('alumniId', 'name email');

        for (const session of pendingMockSessions) {
            const scheduledDate = parseSessionDateTime(session.date, session.time);
            if (!scheduledDate) continue;

            const diffMinutes = (scheduledDate.getTime() - now.getTime()) / (1000 * 60);

            if (diffMinutes <= 5.5 && diffMinutes >= -2.0) {
                const meetingLink = session.meetingLink || `https://meet.jit.si/connectalum-mock-${session._id}`;
                const scheduledTimeDisplay = `${session.time} (${new Date(session.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })})`;

                // Dispatch Email to Candidate (Student)
                if (session.studentId?.email) {
                    await sendPreCallReminderEmail({
                        recipientEmail: session.studentId.email,
                        recipientName: session.studentId.name,
                        peerName: session.alumniId?.name || 'Interviewer',
                        role: 'student',
                        topic: session.title || session.sessionCategory?.replace('_', ' '),
                        scheduledTime: scheduledTimeDisplay,
                        meetingLink,
                        sessionType: 'Mock Interview Session'
                    });
                }

                // Dispatch Email to Interviewer (Alumni)
                if (session.alumniId?.email) {
                    await sendPreCallReminderEmail({
                        recipientEmail: session.alumniId.email,
                        recipientName: session.alumniId.name,
                        peerName: session.studentId?.name || 'Candidate',
                        role: 'alumni',
                        topic: session.title || session.sessionCategory?.replace('_', ' '),
                        scheduledTime: scheduledTimeDisplay,
                        meetingLink,
                        sessionType: 'Mock Interview Session'
                    });
                }

                // In-App Notification for Student
                if (session.studentId?._id) {
                    await notificationModel.create({
                        userId: session.studentId._id,
                        type: 'appointment',
                        message: `⏰ Reminder: Mock Interview "${session.title}" starts in 5 minutes!`,
                        link: '/student/mock-sessions'
                    });
                }

                // In-App Notification for Alumni
                if (session.alumniId?._id) {
                    await notificationModel.create({
                        userId: session.alumniId._id,
                        type: 'appointment',
                        message: `⏰ Reminder: Mock Interview with ${session.studentId?.name || 'Candidate'} starts in 5 minutes!`,
                        link: '/alumni/mock-sessions'
                    });
                }

                // Mark reminder as sent
                session.reminderSent = true;
                if (!session.meetingLink) session.meetingLink = meetingLink;
                await session.save();

                console.log(`⏰ [ReminderCron] 5-minute pre-call reminder sent for MockSession #${session._id} (${session.studentId?.name} & ${session.alumniId?.name})`);
            }
        }
    } catch (error) {
        console.error("❌ [ReminderCron] Error in reminder cycle:", error.message);
    } finally {
        isRunning = false;
    }
};

/**
 * Initializes background interval runner (runs every 15 seconds)
 */
export const startReminderService = () => {
    if (cronInterval) return;
    
    console.log("🚀 [ReminderCron] 5-minute pre-call automated reminder service started (polling every 15s).");
    // Run initial sweep after 2 seconds
    setTimeout(() => {
        checkAndSendUpcomingReminders().catch(() => {});
    }, 2000);

    // Schedule regular 15s intervals
    cronInterval = setInterval(() => {
        checkAndSendUpcomingReminders().catch(() => {});
    }, 15000);
};
