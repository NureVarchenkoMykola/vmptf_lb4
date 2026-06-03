const express = require('express');
const router = express.Router();

const { Review, User, Product } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Керування відгуками
 */

/**
 * @swagger
 * /reviews:
 *   get:
 *     summary: Отримати список відгуків
 *     tags: [Reviews]
 *     responses:
 *       200:
 *         description: Список відгуків
 */
router.get('/', async (req, res) => {
    try {
        const reviews = await Review.findAll({
            include: [
                {
                    model: User,
                    as: 'user'
                },
                {
                    model: Product,
                    as: 'product'
                }
            ]
        });

        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /reviews/{id}:
 *   get:
 *     summary: Отримати відгук за ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID відгуку
 *     responses:
 *       200:
 *         description: Дані відгуку
 *       404:
 *         description: Відгук не знайдено
 */
router.get('/:id', async (req, res) => {
    try {
        const review = await Review.findByPk(req.params.id, {
            include: [
                {
                    model: User,
                    as: 'user'
                },
                {
                    model: Product,
                    as: 'product'
                }
            ]
        });

        if (!review) {
            return res.status(404).json({ message: 'Відгук не знайдено' });
        }

        res.json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /reviews:
 *   post:
 *     summary: Створити відгук
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - product_id
 *               - rating
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               rating:
 *                 type: integer
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: Гарний смартфон за свою ціну
 *     responses:
 *       201:
 *         description: Відгук створено
 *       400:
 *         description: Помилка створення відгуку
 */
router.post('/', async (req, res) => {
    try {
        const review = await Review.createReview(req.body);
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /reviews/{id}:
 *   put:
 *     summary: Оновити відгук
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID відгуку
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rating:
 *                 type: integer
 *                 example: 4
 *               comment:
 *                 type: string
 *                 example: Товар хороший, але доставка була довгою
 *     responses:
 *       200:
 *         description: Відгук оновлено
 *       404:
 *         description: Відгук не знайдено
 */
router.put('/:id', async (req, res) => {
    try {
        const review = await Review.updateReview(req.params.id, req.body);
        res.json(review);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /reviews/{id}:
 *   delete:
 *     summary: Видалити відгук
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID відгуку
 *     responses:
 *       200:
 *         description: Відгук видалено
 *       404:
 *         description: Відгук не знайдено
 */
router.delete('/:id', async (req, res) => {
    try {
        await Review.deleteReview(req.params.id);
        res.json({ message: 'Відгук видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;