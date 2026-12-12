const Participante = require('./Participante');
const Espaco = require('./Espaco');
const Reserva = require('./Reserva');
const Equipamento = require('./Equipamento');

Participante.hasMany(Reserva, { foreignKey: 'participante_id' });
Reserva.belongsTo(Participante, { foreignKey: 'participante_id' });

Espaco.hasMany(Reserva, { foreignKey: 'espaco_id' });
Reserva.belongsTo(Espaco, { foreignKey: 'espaco_id' });

module.exports = { Participante, Espaco, Reserva, Equipamento };
