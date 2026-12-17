const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const mongoose = require("mongoose")
const multer = require("multer")

const app = express()
app.set("trust proxy", 1);

const allowedOrigins = [
    "https://interview-ai-zeta-two.vercel.app",
    "https://interview-91lufxpto-keshavdhiman-4s-projects.vercel.app",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || /^https:\/\/interview-[a-z0-9-]+-keshavdhiman-4s-projects\.vercel\.app$/.test(origin)) {
            return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

app.get("/api/health", (req, res) => {
    const dbReady = mongoose.connection.readyState === 1;
    res.status(dbReady ? 200 : 503).json({
        status: dbReady ? "ok" : "degraded",
        dbConnected: dbReady
    });
});

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

/* centralized error handler */
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({ message: err.message });
    }
    const status = err.status || 500;
    return res.status(status).json({
        message: err.message || "Internal server error"
    });
});

module.exports = app