require('dotenv').config();
const logger = require('../config/logger');
const { Sequelize, DataTypes } = require('sequelize');

const env = process.env.NODE_ENV || 'development';
const config = require('../config/db/db.config')[env];


const sequelize = new Sequelize(config);


const db = {};
db.sequelize = sequelize;

db.Category = require('./category')(sequelize, DataTypes);
db.Product = require('./product')(sequelize, DataTypes);

module.exports = db;
