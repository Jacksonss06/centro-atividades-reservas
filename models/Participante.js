const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Participante = sequelize.define('Participante', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  telefone: { type: DataTypes.STRING, allowNull: true },
}, {
  freezeTableName: true,
  createdAt: 'criado_em',
  updatedAt: 'atualizado_em',
});

module.exports = Participante;
