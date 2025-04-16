require("dotenv").config(); // Load environment variables
const { Sequelize, DataTypes } = require("sequelize");
const logger = require("../logger");

// Load database configuration from environment variables
const config = {
    username: process.env.DEV_DB_USER,
    password: process.env.DEV_DB_PASSWORD,
    database: process.env.DEV_DB_NAME,
    host: process.env.DEV_DB_HOST,
    port: process.env.DEV_DB_PORT || 3306,
    dialect: "mysql",
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
};

// Initialize Sequelize with correct parameters
const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        logging: config.logging,
        pool: config.pool,
    }
);

// Test database connection
sequelize
    .authenticate()
    .then(() =>
        logger.info(
            `✅ Successfully connected to database: ${config.database} at ${config.host}:${config.port}`
        )
    )
    .catch((err) => {
        logger.error("❌ Database connection error:", err);
        process.exit(1); // Exit if the database is not reachable
    });

// Load models
const db = {};
db.sequelize = sequelize;

// Import models
db.Category = require("../../models/category")(sequelize, DataTypes);
db.Product = require("../../models/product")(sequelize, DataTypes);

// Export database object
module.exports = db;
