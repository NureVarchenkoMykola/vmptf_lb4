const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Order = sequelize.define('Order', {
        order_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        order_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        status: {
            type: DataTypes.STRING(50),
            defaultValue: 'new'
        },
        total_amount: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0,
            validate: {
                min: 0
            }
        }
    }, {
        tableName: 'orders',
        timestamps: false,
        indexes: [
            {
                fields: ['user_id']
            },
            {
                fields: ['status']
            }
        ]
    });

    Order.createOrder = async function (data) {
        return await Order.create(data);
    };

    Order.updateOrder = async function (id, data) {
        const order = await Order.findByPk(id);

        if (!order) {
            throw new Error('Замовлення не знайдено');
        }

        return await order.update(data);
    };

    Order.deleteOrder = async function (id) {
        const order = await Order.findByPk(id);

        if (!order) {
            throw new Error('Замовлення не знайдено');
        }

        await order.destroy();
        return true;
    };

    Order.calculateTotalAmount = async function (id) {
        const order = await Order.findByPk(id, {
            include: ['items']
        });

        if (!order) {
            throw new Error('Замовлення не знайдено');
        }

        let total = 0;

        order.items.forEach((item) => {
            total += Number(item.quantity) * Number(item.price_at_order);
        });

        order.total_amount = total;
        await order.save();

        return order;
    };

    return Order;
};