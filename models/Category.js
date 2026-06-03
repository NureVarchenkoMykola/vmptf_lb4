const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Category = sequelize.define('Category', {
        category_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        category_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'categories',
        timestamps: false
    });

    Category.createCategory = async function (data) {
        return await Category.create(data);
    };

    Category.updateCategory = async function (id, data) {
        const category = await Category.findByPk(id);

        if (!category) {
            throw new Error('Категорію не знайдено');
        }

        return await category.update(data);
    };

    Category.deleteCategory = async function (id) {
        const category = await Category.findByPk(id);

        if (!category) {
            throw new Error('Категорію не знайдено');
        }

        await category.destroy();
        return true;
    };

    return Category;
};