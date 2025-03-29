require('dotenv').config();
const logger = require('../logger');
const { Sequelize } = require('sequelize');

const env = process.env.NODE_ENV || 'development';
const config = require('./db.config')[env];

const sequelize = new Sequelize(config);

// Test the connection
sequelize.authenticate()
    .then(() => {
        logger.info(`Successfully connected to database ${config.database}`);
    })
    .catch(err => {
        logger.error('Error connecting to MySQL database:', err);
        process.exit(1);
    });

module.exports = sequelize;