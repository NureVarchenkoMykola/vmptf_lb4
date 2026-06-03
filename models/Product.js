const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Product = sequelize.define('Product', {
        product_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        product_name: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        },
        stock_quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 0
            }
        },
        category_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'products',
        timestamps: false,
        indexes: [
            {
                fields: ['category_id']
            },
            {
                fields: ['product_name']
            }
        ]
    });

    Product.createProduct = async function (data) {
        return await Product.create(data);
    };

    Product.updateProduct = async function (id, data) {
        const product = await Product.findByPk(id);

        if (!product) {
            throw new Error('Товар не знайдено');
        }

        return await product.update(data);
    };

    Product.deleteProduct = async function (id) {
        const product = await Product.findByPk(id);

        if (!product) {
            throw new Error('Товар не знайдено');
        }

        await product.destroy();
        return true;
    };

    return Product;
};