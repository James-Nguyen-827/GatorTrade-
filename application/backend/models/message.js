module.exports = (sequelize, DataTypes) => {
    const Message = sequelize.define(
        "Message",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            senderId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            receiverId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            productId: {
                type: DataTypes.INTEGER,
                allowNull: true,
            },
            messageContent: {
                type: DataTypes.TEXT,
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
        }
    );

    Message.associate = (models) => {
        Message.belongsTo(models.User, {
            as: "Sender",
            foreignKey: "senderId",
        });
        Message.belongsTo(models.User, {
            as: "Receiver",
            foreignKey: "receiverId",
        });
        Message.belongsTo(models.Product, { foreignKey: "productId" });
    };

    return Message;
};
