const express = require('express');
const router = express.Router();

const { Category } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Керування категоріями товарів
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Отримати список категорій
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Список категорій
 */
router.get('/', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Отримати категорію за ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID категорії
 *     responses:
 *       200:
 *         description: Дані категорії
 *       404:
 *         description: Категорію не знайдено
 */
router.get('/:id', async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({ message: 'Категорію не знайдено' });
        }

        res.json(category);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Створити категорію
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - category_name
 *             properties:
 *               category_name:
 *                 type: string
 *                 example: Смартфони
 *               description:
 *                 type: string
 *                 example: Мобільні телефони та аксесуари
 *     responses:
 *       201:
 *         description: Категорію створено
 */
router.post('/', async (req, res) => {
    try {
        const category = await Category.createCategory(req.body);
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Оновити категорію
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID категорії
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_name:
 *                 type: string
 *                 example: Ноутбуки
 *               description:
 *                 type: string
 *                 example: Портативні комп’ютери
 *     responses:
 *       200:
 *         description: Категорію оновлено
 *       404:
 *         description: Категорію не знайдено
 */
router.put('/:id', async (req, res) => {
    try {
        const category = await Category.updateCategory(req.params.id, req.body);
        res.json(category);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Видалити категорію
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID категорії
 *     responses:
 *       200:
 *         description: Категорію видалено
 *       404:
 *         description: Категорію не знайдено
 */
router.delete('/:id', async (req, res) => {
    try {
        await Category.deleteCategory(req.params.id);
        res.json({ message: 'Категорію видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;