const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'reservas_equipamentos',
    'fullstack',
    'senha_fullstack',
    {
        host: 'localhost',
        dialect: 'mysql'
    }
);

module.exports = sequelize;
