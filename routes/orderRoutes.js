const express = require('express');
const router = express.Router();

const { Order, User, OrderItem, Product } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Керування замовленнями
 */

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Отримати список замовлень
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Список замовлень
 */
router.get('/', async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [
                {
                    model: User,
                    as: 'user'
                },
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product'
                        }
                    ]
                }
            ]
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Отримати замовлення за ID
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     responses:
 *       200:
 *         description: Дані замовлення
 *       404:
 *         description: Замовлення не знайдено
 */
router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id, {
            include: [
                {
                    model: User,
                    as: 'user'
                },
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        {
                            model: Product,
                            as: 'product'
                        }
                    ]
                }
            ]
        });

        if (!order) {
            return res.status(404).json({ message: 'Замовлення не знайдено' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Створити замовлення
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               status:
 *                 type: string
 *                 example: new
 *               total_amount:
 *                 type: number
 *                 example: 0
 *     responses:
 *       201:
 *         description: Замовлення створено
 *       400:
 *         description: Помилка створення замовлення
 */
router.post('/', async (req, res) => {
    try {
        const order = await Order.createOrder(req.body);
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Оновити замовлення
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: completed
 *               total_amount:
 *                 type: number
 *                 example: 15999.00
 *     responses:
 *       200:
 *         description: Замовлення оновлено
 *       404:
 *         description: Замовлення не знайдено
 */
router.put('/:id', async (req, res) => {
    try {
        const order = await Order.updateOrder(req.params.id, req.body);
        res.json(order);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /orders/{id}/calculate-total:
 *   patch:
 *     summary: Перерахувати загальну суму замовлення
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     responses:
 *       200:
 *         description: Суму замовлення перераховано
 *       404:
 *         description: Замовлення не знайдено
 */
router.patch('/:id/calculate-total', async (req, res) => {
    try {
        const order = await Order.calculateTotalAmount(req.params.id);
        res.json(order);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /orders/{id}:
 *   delete:
 *     summary: Видалити замовлення
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID замовлення
 *     responses:
 *       200:
 *         description: Замовлення видалено
 *       404:
 *         description: Замовлення не знайдено
 */
router.delete('/:id', async (req, res) => {
    try {
        await Order.deleteOrder(req.params.id);
        res.json({ message: 'Замовлення видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;