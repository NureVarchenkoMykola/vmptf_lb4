const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Review = sequelize.define('Review', {
        review_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        product_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        rating: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
                max: 5
            }
        },
        comment: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'reviews',
        timestamps: false,
        indexes: [
            {
                fields: ['user_id']
            },
            {
                fields: ['product_id']
            },
            {
                fields: ['rating']
            }
        ]
    });

    Review.createReview = async function (data) {
        return await Review.create(data);
    };

    Review.updateReview = async function (id, data) {
        const review = await Review.findByPk(id);

        if (!review) {
            throw new Error('Відгук не знайдено');
        }

        return await review.update(data);
    };

    Review.deleteReview = async function (id) {
        const review = await Review.findByPk(id);

        if (!review) {
            throw new Error('Відгук не знайдено');
        }

        await review.destroy();
        return true;
    };

    return Review;
};