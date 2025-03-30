module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define(
        "Product",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            userId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            categoryId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: false,
            },
            price: {
                type: DataTypes.DECIMAL(5, 2),
                allowNull: false,
            },
            status: {
                type: DataTypes.ENUM("Pending", "Approved", "Rejected"),
                allowNull: false,
                defaultValue: "Pending",
            },
            createdAt: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW,
            },
            updatedAt: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW,
                onUpdate: DataTypes.NOW,
            },
        }
    );

    Product.associate = (models) => {
        Product.belongsTo(models.User, { foreignKey: "userId" });
        Product.belongsTo(models.Category, { foreignKey: "categoryId" });
        Product.hasMany(models.Message, { foreignKey: "productId" });
        Product.hasMany(models.Media, { foreignKey: "productId" });
    };

    return Product;
};
