module.exports = (sequelize, DataTypes) => {
    const Media = sequelize.define(
        "Media",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            productId: {
                type: DataTypes.INTEGER,
                allowNull: true,
            },
            title: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            resolution: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            url: {
                type: DataTypes.STRING(512),
                allowNull: false,
            },
            type: {
                type: DataTypes.ENUM("Photo", "Video"),
                allowNull: false,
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
        },
        {
            tableName: "Media",
            timestamps: true,
        }
    );

    Media.associate = (models) => {
        Media.belongsTo(models.Product, {
            foreignKey: "productId",
            onDelete: "CASCADE",
            onUpdate: "CASCADE",
        });
    };

    return Media;
};
