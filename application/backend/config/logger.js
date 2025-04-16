const winston = require("winston");
const { combine, timestamp, printf, colorize, align, errors, json } =
    winston.format;
const DailyRotateFile = require("winston-daily-rotate-file");

// Define log format
const logFormat = printf(({ level, message, timestamp, stack }) => {
    return `${timestamp} ${level}: ${stack || message}`;
});

// Logger configuration
const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || "info",
    format: combine(
        errors({ stack: true }), // <-- use errors format
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        process.env.NODE_ENV === "production"
            ? json()
            : combine(colorize(), align(), logFormat)
    ),
    transports: [
        // Console transport
        new winston.transports.Console(),

        // Daily rotating file transport for errors
        new DailyRotateFile({
            level: "error",
            filename: "logs/error-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            zippedArchive: true,
            maxSize: "20m",
            maxFiles: "30d",
        }),

        // Daily rotating file transport for all logs
        new DailyRotateFile({
            filename: "logs/combined-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            zippedArchive: true,
            maxSize: "20m",
            maxFiles: "30d",
        }),
    ],
    exceptionHandlers: [
        new DailyRotateFile({
            filename: "logs/exceptions-%DATE%.log",
            datePattern: "YYYY-MM-DD",
            zippedArchive: true,
            maxSize: "20m",
            maxFiles: "30d",
        }),
    ],
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (ex) => {
    throw ex;
});

module.exports = logger;
