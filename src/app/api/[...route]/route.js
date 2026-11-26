import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import connectDB from '../../../../config/db.js';
import userRouter from '../../../../routes/userRoute.js';
import jobRouter from '../../../../routes/jobRoute.js';
import mentorRoutes from '../../../../routes/mentorRoute.js';
import eventRoutes from '../../../../routes/eventRoutes.js';
import alumniRouter from '../../../../routes/alumniRoute.js';
import mentorshipRouter from '../../../../routes/mentorshipRoute.js';
import forumRouter from '../../../../routes/forumRoute.js';
import notificationRouter from '../../../../routes/notificationRoute.js';
import studentRoutes from '../../../../routes/studentRoutes.js';
import alumniRoutes from '../../../../routes/alumniRoutes.js';
import referralRouter from '../../../../routes/referralRoutes.js';
import mockSessionRouter from '../../../../routes/mockSessionRoutes.js';
import { startReminderService, checkAndSendUpcomingReminders } from '../../../../utils/reminderCron.js';

// ESM-compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Initialize Express app inside Next.js App Router
const app = express();

// Security Headers: Helmet protection against common web vulnerabilities
app.use(helmet({
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false, // Managed by Next.js
}));

// Compression: Gzip/Deflate compression for fast network payloads
app.use(compression());

// CORS: Dynamic origins with credentials support
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:3000',
  'http://localhost:4000',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || allowedOrigins.length === 0) {
      return callback(null, true);
    }
    return callback(new Error(`Origin ${origin} not allowed by CORS`), false);
  },
  credentials: true,
}));

// Serve static files from the /uploads/ directory at the project root as fallback
const uploadsDir = path.resolve(__dirname, '../../../../uploads');
app.use('/uploads', express.static(uploadsDir));

// Middleware to skip express.json() if body is already parsed by Next.js handleRequest
app.use((req, res, next) => {
  if (req.body !== undefined && req.body !== null && typeof req.body === 'object') {
    return next();
  }
  express.json({ limit: '10mb' })(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
    express.urlencoded({ limit: '10mb', extended: true })(req, res, next);
  });
});

// Health check monitoring endpoint for uptime and deployment checks
app.get("/api/health", async (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.status(200).json({
    status: isConnected ? "healthy" : "degraded",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    database: {
      connected: isConnected,
      host: isConnected ? mongoose.connection.host : "disconnected",
    },
    version: "1.0.0"
  });
});



// Manual or cron trigger endpoint for 5-minute pre-call reminders
app.post("/api/reminders/trigger", async (req, res) => {
  try {
    await checkAndSendUpcomingReminders();
    res.json({ success: true, message: "Reminder sweep completed successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// API endpoint routing — DB connection is established lazily per-request
// inside handleRequest() which respects the mongoose readyState guard.
app.use("/api/user", userRouter);
app.use("/api/jobs", jobRouter);
app.use("/api/mentors", mentorRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/alumni", alumniRouter);
app.use("/api/mentorship", mentorshipRouter);
app.use("/api/forum", forumRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/student", studentRoutes);
app.use("/api/alumni-role", alumniRoutes);
app.use("/api/referrals", referralRouter);
app.use("/api/mock-sessions", mockSessionRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

let isReminderServiceStarted = false;

// Catch-all Handler for Next.js App Router API
async function handleRequest(req) {
  // Ensure DB connection is established before routing serverless requests
  const connected = await connectDB();
  if (connected && !isReminderServiceStarted) {
    isReminderServiceStarted = true;
    startReminderService();
  }
  if (!connected && !process.env.MONGO_URI && !process.env.MONGODB_URI) {
    return new Response(JSON.stringify({ 
      success: false, 
      message: "Database connection error: MONGO_URI environment variable is not configured." 
    }), {
      status: 500,
      headers: { 'content-type': 'application/json' }
    });
  }

  const url = new URL(req.url);
  const path = url.pathname + url.search;
  
  let body = {};
  let file = null;
  let files = {};

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    try {
      const contentType = req.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const text = await req.text();
        if (text && text.trim()) {
          try {
            body = JSON.parse(text);
          } catch {
            body = {};
          }
        } else {
          body = {};
        }
      } else if (contentType.includes('multipart/form-data')) {
        const formData = await req.formData();
        body = {};
        for (const [key, value] of formData.entries()) {
          if (value && typeof value === 'object' && typeof value.arrayBuffer === 'function') {
            const arrayBuf = await value.arrayBuffer();
            const buffer = Buffer.from(arrayBuf);
            const fileObj = {
              fieldname: key,
              originalname: value.name || 'file',
              encoding: '7bit',
              mimetype: value.type || 'application/octet-stream',
              buffer: buffer,
              size: buffer.length
            };
            if (!file) file = fileObj;
            if (!files[key]) files[key] = [];
            files[key].push(fileObj);
          } else {
            body[key] = value;
          }
        }
      } else if (contentType.includes('application/x-www-form-urlencoded')) {
        const text = await req.text();
        body = text ? Object.fromEntries(new URLSearchParams(text)) : {};
      } else {
        const text = await req.text();
        if (text && text.trim()) {
          try {
            body = JSON.parse(text);
          } catch {
            body = text;
          }
        }
      }
    } catch (e) {
      console.warn('Body parsing warning in handleRequest:', e.message);
      body = {};
    }
  }

  return new Promise((resolve) => {
    const headerMap = {};
    req.headers.forEach((val, key) => {
      headerMap[key.toLowerCase()] = val;
    });

    const fakeReq = {
      url: path,
      originalUrl: path,
      method: req.method,
      headers: headerMap,
      body: body,
      file: file,
      files: Object.keys(files).length > 0 ? files : undefined,
      query: Object.fromEntries(url.searchParams),
      params: {},
      ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '127.0.0.1',
      ips: [],
      socket: { remoteAddress: '127.0.0.1' },
      connection: { remoteAddress: '127.0.0.1' },
      on() { return this; },
      once() { return this; },
      emit() { return false; },
      removeListener() { return this; },
      off() { return this; },
      pipe(dest) { return dest; },
      unpipe() { return this; },
      resume() { return this; },
      pause() { return this; },
      get(header) {
        return headerMap[header ? header.toLowerCase() : ''];
      },
      header(header) {
        return headerMap[header ? header.toLowerCase() : ''];
      }
    };

    let statusCode = 200;
    const responseHeaders = {
      'content-type': 'application/json',
    };
    let responseData = '';
    let isResolved = false;

    const fakeRes = {
      statusCode: 200,
      status(code) {
        statusCode = code;
        this.statusCode = code;
        return this;
      },
      setHeader(name, value) {
        if (name && value) {
          responseHeaders[String(name).toLowerCase()] = String(value);
        }
        return this;
      },
      getHeader(name) {
        return responseHeaders[name ? String(name).toLowerCase() : ''];
      },
      removeHeader(name) {
        if (name) delete responseHeaders[String(name).toLowerCase()];
      },
      json(data) {
        if (isResolved) return;
        isResolved = true;
        responseHeaders['content-type'] = 'application/json';
        responseData = JSON.stringify(data);
        resolve(new Response(responseData, { status: statusCode, headers: responseHeaders }));
      },
      send(data) {
        if (isResolved) return;
        isResolved = true;
        if (typeof data === 'object' && data !== null) {
          responseHeaders['content-type'] = 'application/json';
          responseData = JSON.stringify(data);
        } else {
          responseData = String(data || '');
        }
        resolve(new Response(responseData, { status: statusCode, headers: responseHeaders }));
      },
      end(data) {
        if (isResolved) return;
        isResolved = true;
        if (data) {
          responseData = typeof data === 'string' ? data : JSON.stringify(data);
        }
        resolve(new Response(responseData, { status: statusCode, headers: responseHeaders }));
      }
    };

    try {
      app(fakeReq, fakeRes);
    } catch (err) {
      if (!isResolved) {
        isResolved = true;
        resolve(new Response(JSON.stringify({ success: false, message: err.message }), {
          status: 500,
          headers: { 'content-type': 'application/json' }
        }));
      }
    }
  });
}

export { handleRequest as GET, handleRequest as POST, handleRequest as PUT, handleRequest as DELETE, handleRequest as PATCH };
