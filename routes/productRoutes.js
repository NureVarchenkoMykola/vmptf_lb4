const express = require('express');
const router = express.Router();

const { Product, Category } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Керування товарами
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Отримати список товарів
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список товарів
 */
router.get('/', async (req, res) => {
    try {
        const products = await Product.findAll({
            include: [
                {
                    model: Category,
                    as: 'category'
                }
            ]
        });

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Отримати товар за ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товару
 *     responses:
 *       200:
 *         description: Дані товару
 *       404:
 *         description: Товар не знайдено
 */
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [
                {
                    model: Category,
                    as: 'category'
                }
            ]
        });

        if (!product) {
            return res.status(404).json({ message: 'Товар не знайдено' });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Створити товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_name
 *               - price
 *               - stock_quantity
 *               - category_id
 *             properties:
 *               product_name:
 *                 type: string
 *                 example: Samsung Galaxy A55
 *               description:
 *                 type: string
 *                 example: Смартфон Samsung
 *               price:
 *                 type: number
 *                 example: 15999.00
 *               stock_quantity:
 *                 type: integer
 *                 example: 10
 *               category_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Товар створено
 *       400:
 *         description: Помилка створення товару
 */
router.post('/', async (req, res) => {
    try {
        const product = await Product.createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Оновити товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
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
 *               product_name:
 *                 type: string
 *                 example: Samsung Galaxy A55
 *               description:
 *                 type: string
 *                 example: Оновлений опис товару
 *               price:
 *                 type: number
 *                 example: 14999.00
 *               stock_quantity:
 *                 type: integer
 *                 example: 8
 *               category_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Товар оновлено
 *       404:
 *         description: Товар не знайдено
 */
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.updateProduct(req.params.id, req.body);
        res.json(product);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Видалити товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID товару
 *     responses:
 *       200:
 *         description: Товар видалено
 *       404:
 *         description: Товар не знайдено
 */
router.delete('/:id', async (req, res) => {
    try {
        await Product.deleteProduct(req.params.id);
        res.json({ message: 'Товар видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;