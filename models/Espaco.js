const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Espaco = sequelize.define('Espaco', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  localizacao: { type: DataTypes.STRING, allowNull: false },
  capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
}, {
  freezeTableName: true,
  createdAt: 'criado_em',
  updatedAt: 'atualizado_em',
});

module.exports = Espaco;
