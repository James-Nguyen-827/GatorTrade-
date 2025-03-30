module.exports = (sequelize, DataTypes) => {
    const Category = sequelize.define('Category', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.ENUM(
                'Fashion and Clothing',
                'Books & Learning Materials',
                'Sports & Fitness',
                'Science & Lab Equipment',
                'Teacher & Classroom Supplies',
                'Tech Accessories'
            ),
            allowNull: false
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            onUpdate: DataTypes.NOW
        }
    },
        {
            tableName: 'Category',  // ✅ Force Sequelize to use the correct table name
            freezeTableName: true   // ✅ Prevents Sequelize from pluralizing table names
    });

    Category.associate = (models) => {
        Category.hasMany(models.Product, { foreignKey: 'categoryId' });
    };

    return Category;
};