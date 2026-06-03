const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize) => {
    const User = sequelize.define('User', {
        user_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        full_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone: {
            type: DataTypes.STRING(20),
            allowNull: true
        },
        address: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'users',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false
    });

    User.createUser = async function (data) {
        if (!data.password) {
            throw new Error('Пароль є обов’язковим');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        return await User.create({
            ...data,
            password: hashedPassword
        });
    };

    User.updateUser = async function (id, data) {
        const user = await User.findByPk(id);

        if (!user) {
            throw new Error('Користувача не знайдено');
        }

        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }

        return await user.update(data);
    };

    User.deleteUser = async function (id) {
        const user = await User.findByPk(id);

        if (!user) {
            throw new Error('Користувача не знайдено');
        }

        await user.destroy();
        return true;
    };

    return User;
};