const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Reserva = sequelize.define('Reserva', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  data_uso: { type: DataTypes.DATEONLY, allowNull: false },
  periodo: {
    type: DataTypes.ENUM('MANHA', 'TARDE', 'NOITE'),
    allowNull: false,
  },
  quantidade: { type: DataTypes.INTEGER, allowNull: false },
  status: {
    type: DataTypes.ENUM('PENDENTE', 'CONFIRMADA', 'CANCELADA'),
    allowNull: false,
    defaultValue: 'PENDENTE',
  },
  equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
}, {
  freezeTableName: true,
  createdAt: 'criado_em',
  updatedAt: 'atualizado_em',
});

module.exports = Reserva;
