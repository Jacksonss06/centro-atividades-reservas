const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'reservas_equipamentos',
  process.env.DB_USER || 'fullstack',
  process.env.DB_PASSWORD || 'senha_fullstack',
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
      // Necessário para caching_sha2_password no MySQL 8 em conexão local.
      allowPublicKeyRetrieval: true,
    },
  },
);

module.exports = sequelize;
