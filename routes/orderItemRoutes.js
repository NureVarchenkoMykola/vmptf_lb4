const express = require('express');
const router = express.Router();

const { OrderItem, Order, Product } = require('../models');

/**
 * @swagger
 * tags:
 *   name: OrderItems
 *   description: Керування товарами у замовленнях
 */

/**
 * @swagger
 * /order-items:
 *   get:
 *     summary: Отримати список товарів у замовленнях
 *     tags: [OrderItems]
 *     responses:
 *       200:
 *         description: Список товарів у замовленнях
 */
router.get('/', async (req, res) => {
    try {
        const orderItems = await OrderItem.findAll({
            include: [
                {
                    model: Order,
                    as: 'order'
                },
                {
                    model: Product,
                    as: 'product'
                }
            ]
        });

        res.json(orderItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /order-items/{orderId}/{productId}:
 *   get:
 *     summary: Отримати товар у замовленні за ID замовлення та ID товару
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товару
 *     responses:
 *       200:
 *         description: Дані товару у замовленні
 *       404:
 *         description: Товар у замовленні не знайдено
 */
router.get('/:orderId/:productId', async (req, res) => {
    try {
        const orderItem = await OrderItem.findOne({
            where: {
                order_id: req.params.orderId,
                product_id: req.params.productId
            },
            include: [
                {
                    model: Order,
                    as: 'order'
                },
                {
                    model: Product,
                    as: 'product'
                }
            ]
        });

        if (!orderItem) {
            return res.status(404).json({ message: 'Товар у замовленні не знайдено' });
        }

        res.json(orderItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /order-items:
 *   post:
 *     summary: Додати товар до замовлення
 *     tags: [OrderItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - product_id
 *               - quantity
 *               - price_at_order
 *             properties:
 *               order_id:
 *                 type: integer
 *                 example: 1
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               quantity:
 *                 type: integer
 *                 example: 2
 *               price_at_order:
 *                 type: number
 *                 example: 15999.00
 *     responses:
 *       201:
 *         description: Товар додано до замовлення
 *       400:
 *         description: Помилка додавання товару до замовлення
 */
router.post('/', async (req, res) => {
    try {
        const orderItem = await OrderItem.createOrderItem(req.body);
        res.status(201).json(orderItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /order-items/{orderId}/{productId}:
 *   put:
 *     summary: Оновити товар у замовленні
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товару
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *                 example: 3
 *               price_at_order:
 *                 type: number
 *                 example: 14999.00
 *     responses:
 *       200:
 *         description: Товар у замовленні оновлено
 *       404:
 *         description: Товар у замовленні не знайдено
 */
router.put('/:orderId/:productId', async (req, res) => {
    try {
        const orderItem = await OrderItem.updateOrderItem(
            req.params.orderId,
            req.params.productId,
            req.body
        );

        res.json(orderItem);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /order-items/{orderId}/{productId}:
 *   delete:
 *     summary: Видалити товар із замовлення
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товару
 *     responses:
 *       200:
 *         description: Товар із замовлення видалено
 *       404:
 *         description: Товар у замовленні не знайдено
 */
router.delete('/:orderId/:productId', async (req, res) => {
    try {
        await OrderItem.deleteOrderItem(req.params.orderId, req.params.productId);
        res.json({ message: 'Товар із замовлення видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;