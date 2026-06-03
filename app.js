const express = require('express');
const swaggerUi = require('swagger-ui-express');
const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const { sequelize } = require('./models');
const swaggerSpec = require('./config/swagger');

const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const orderItemRoutes = require('./routes/orderItemRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/auth', authRoutes);
app.use('/users', authMiddleware, userRoutes);
app.use('/categories', authMiddleware, categoryRoutes);
app.use('/products', authMiddleware, productRoutes);
app.use('/orders', authMiddleware, orderRoutes);
app.use('/order-items', authMiddleware, orderItemRoutes);
app.use('/reviews', authMiddleware, reviewRoutes);

app.get('/', (req, res) => {
    res.send('Online Store API is running');
});

const PORT = 3000;

sequelize.sync()
    .then(() => {
        console.log('Database synchronized');
        app.listen(PORT, () => {
            console.log(`Server started on http://localhost:${PORT}`);
            console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
        });
    })
    .catch((error) => {
        console.error('Database connection error:', error);
    });