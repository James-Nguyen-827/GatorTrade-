require("dotenv").config();
const logger = require("../config/logger");
const { Sequelize, DataTypes } = require("sequelize");

const env = process.env.NODE_ENV || "development";
const config = require("../config/db/db.config")[env];

const sequelize = new Sequelize(config);

const db = {};
db.sequelize = sequelize;

db.Category = require("./category")(sequelize, DataTypes);
db.Product = require("./product")(sequelize, DataTypes);
db.Message = require("./message")(sequelize, DataTypes);
db.User = require("./user")(sequelize, DataTypes);
db.Media = require("./media")(sequelize, DataTypes);

// Setup associations
Object.values(db).forEach((model) => {
    if (model.associate) {
        model.associate(db);
    }
});

module.exports = db;
