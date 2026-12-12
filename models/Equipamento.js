const mongoose = require('mongoose');

const equipamentoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  categoria: {
    type: String,
    required: true,
    enum: ['AUDIO', 'VIDEO', 'INFORMATICA'],
  },
  quantidade_disponivel: { type: Number, required: true, min: 0 },
  detalhes: { type: mongoose.Schema.Types.Mixed, required: true },
}, {
  timestamps: { createdAt: 'criado_em', updatedAt: 'atualizado_em' },
});

equipamentoSchema.index({ nome: 'text' });

module.exports = mongoose.model('Equipamento', equipamentoSchema);
