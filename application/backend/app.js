require("dotenv").config();
const express = require("express");
const logger = require("./config/logger");
const cors = require("cors");
const db = require("./config/db/db"); // Import the database object
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const messageRouts = require("./routes/messageRoutes");
const userRoutes = require("./routes/userRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const { testS3Connection } = require("./config/awsConfig");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

async function initializeApp() {
    try {
        logger.info("🚀 Attempting database connection...");
        await db.sequelize.authenticate(); // FIXED: Proper sequelize call
        logger.info("✅ Database connection established");

        // Test database query
        const [result] = await db.sequelize.query("SELECT 1+1 AS result"); // FIXED
        logger.info("✅ Database test query result:", result);

        // Sync models with database (Optional: { force: true } resets tables)
        await db.sequelize.sync({ alter: true }); // Ensures tables are up to date
        logger.info("✅ Database synchronized");

        logger.info("Testing AWS S3 connection...");
        const res = await testS3Connection(); // Call the test function
        logger.info(res); // Log the success message
        await testS3Connection();

        // Routes
        app.use("/api/categories", categoryRoutes);
        app.use("/api/products", productRoutes);
        app.use("/api/users", userRoutes);
        app.use("/api/messages", messageRouts);
        app.use("/api/media", mediaRoutes);

        // 404 handler
        app.use((req, res) =>
            res.status(404).json({
                status: "error",
                message: "Route not found",
            })
        );

        // Global error handling middleware
        app.use((err, req, res, next) => {
            logger.error("❌ Unhandled error:", err.stack);
            res.status(500).json({
                status: "error",
                message: "Internal server error",
            });
        });

        // Start server
        const PORT = process.env.PORT || 3000;
        const server = app.listen(PORT, () => {
            logger.info(`🚀 Server running on port ${PORT}`);
        });

        // Handle server errors
        server.on("error", (err) => {
            logger.error("❌ Server error:", err);
            if (err.code === "EADDRINUSE") {
                logger.error(`⚠️ Port ${PORT} is already in use`);
            }
        });
    } catch (error) {
        logger.error("❌ Initialization failed:", error);
        process.exit(1);
    }
}

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
    logger.error("❌ Uncaught Exception:", err);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    logger.error("❌ Unhandled Rejection:", err);
});

// Start application
initializeApp();
