const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const OrderItem = sequelize.define('OrderItem', {
        order_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        product_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        price_at_order: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        }
    }, {
        tableName: 'order_items',
        timestamps: false,
        indexes: [
            {
                fields: ['order_id']
            },
            {
                fields: ['product_id']
            }
        ]
    });

    OrderItem.createOrderItem = async function (data) {
        return await OrderItem.create(data);
    };

    OrderItem.updateOrderItem = async function (orderId, productId, data) {
        const orderItem = await OrderItem.findOne({
            where: {
                order_id: orderId,
                product_id: productId
            }
        });

        if (!orderItem) {
            throw new Error('Товар у замовленні не знайдено');
        }

        return await orderItem.update(data);
    };

    OrderItem.deleteOrderItem = async function (orderId, productId) {
        const orderItem = await OrderItem.findOne({
            where: {
                order_id: orderId,
                product_id: productId
            }
        });

        if (!orderItem) {
            throw new Error('Товар у замовленні не знайдено');
        }

        await orderItem.destroy();
        return true;
    };

    return OrderItem;
};