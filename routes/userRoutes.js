const express = require('express');
const router = express.Router();

const { User } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Керування користувачами
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Отримати список користувачів
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Список користувачів
 */
router.get('/', async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Отримати користувача за ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID користувача
 *     responses:
 *       200:
 *         description: Дані користувача
 *       404:
 *         description: Користувача не знайдено
 */
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({ message: 'Користувача не знайдено' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Створити користувача
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - full_name
 *               - email
 *               - password
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Іван Петренко
 *               email:
 *                 type: string
 *                 example: ivan@example.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *               phone:
 *                 type: string
 *                 example: "+380501112233"
 *               address:
 *                 type: string
 *                 example: м. Харків
 *     responses:
 *       201:
 *         description: Користувача створено
 *       400:
 *         description: Помилка створення користувача
 */
router.post('/', async (req, res) => {
    try {
        const user = await User.createUser(req.body);

        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;

        res.status(201).json(userWithoutPassword);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Оновити користувача
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID користувача
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Іван Петренко
 *               email:
 *                 type: string
 *                 example: ivan.new@example.com
 *               password:
 *                 type: string
 *                 example: "654321"
 *               phone:
 *                 type: string
 *                 example: "+380501112233"
 *               address:
 *                 type: string
 *                 example: м. Київ
 *     responses:
 *       200:
 *         description: Користувача оновлено
 *       404:
 *         description: Користувача не знайдено
 */
router.put('/:id', async (req, res) => {
    try {
        const user = await User.updateUser(req.params.id, req.body);

        const userWithoutPassword = user.toJSON();
        delete userWithoutPassword.password;

        res.json(userWithoutPassword);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Видалити користувача
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID користувача
 *     responses:
 *       200:
 *         description: Користувача видалено
 *       404:
 *         description: Користувача не знайдено
 */
router.delete('/:id', async (req, res) => {
    try {
        await User.deleteUser(req.params.id);
        res.json({ message: 'Користувача видалено' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;