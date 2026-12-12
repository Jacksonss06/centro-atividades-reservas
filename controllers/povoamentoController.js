const { Participante, Espaco, Reserva, Equipamento } = require('../models');

async function executar(req, res) {
  const participantes = await Participante.bulkCreate([
    { nome: 'Ana Martins', email: 'ana@centro.com', telefone: '85999990001' },
    { nome: 'Bruno Silva', email: 'bruno@centro.com', telefone: '85999990002' },
    { nome: 'Carla Souza', email: 'carla@centro.com', telefone: null },
  ]);

  const espacos = await Espaco.bulkCreate([
    { nome: 'Auditório', localizacao: 'Térreo', capacidade_pessoas: 100 },
    { nome: 'Laboratório', localizacao: '1º andar', capacidade_pessoas: 30 },
    { nome: 'Sala de Reuniões', localizacao: '2º andar', capacidade_pessoas: 15 },
  ]);

  const equipamentos = await Equipamento.insertMany([
    { nome: 'Caixa de Som Portátil', categoria: 'AUDIO', quantidade_disponivel: 0, detalhes: { potencia: '200 W', conexao: 'Bluetooth' } },
    { nome: 'Mesa de Som', categoria: 'AUDIO', quantidade_disponivel: 3, detalhes: { canais: 12, conexao: 'USB' } },
    { nome: 'Microfone sem Fio', categoria: 'AUDIO', quantidade_disponivel: 2, detalhes: { alcance: '50 m', tipo: 'UHF' } },
    { nome: 'Câmera de Vídeo', categoria: 'VIDEO', quantidade_disponivel: 4, detalhes: { resolucao: '4K', zoom: '20x' } },
    { nome: 'Projetor Multimídia', categoria: 'VIDEO', quantidade_disponivel: 1, detalhes: { lumens: 4000, resolucao: 'Full HD' } },
    { nome: 'Televisor', categoria: 'VIDEO', quantidade_disponivel: 0, detalhes: { tela: '55 polegadas', resolucao: '4K' } },
    { nome: 'Computador Desktop', categoria: 'INFORMATICA', quantidade_disponivel: 3, detalhes: { processador: 'Core i5', memoria: '16 GB' } },
    { nome: 'Monitor', categoria: 'INFORMATICA', quantidade_disponivel: 6, detalhes: { tela: '24 polegadas', conexao: 'HDMI' } },
    { nome: 'Notebook', categoria: 'INFORMATICA', quantidade_disponivel: 5, detalhes: { processador: 'Core i7', armazenamento: '512 GB SSD' } },
    { nome: 'Roteador', categoria: 'INFORMATICA', quantidade_disponivel: 2, detalhes: { padrao: 'Wi-Fi 6', portas: 4 } },
  ]);

  await Reserva.bulkCreate([
    { data_uso: '2026-12-10', periodo: 'MANHA', quantidade: 1, status: 'PENDENTE', equipamento_mongodb_id: equipamentos[2]._id.toString(), participante_id: participantes[0].id, espaco_id: espacos[0].id },
    { data_uso: '2026-12-11', periodo: 'TARDE', quantidade: 1, status: 'CONFIRMADA', equipamento_mongodb_id: equipamentos[1]._id.toString(), participante_id: participantes[1].id, espaco_id: espacos[2].id },
    { data_uso: '2026-12-12', periodo: 'NOITE', quantidade: 1, status: 'CANCELADA', equipamento_mongodb_id: equipamentos[4]._id.toString(), participante_id: participantes[2].id, espaco_id: espacos[1].id },
  ]);

  res.render('povoamento/sucesso', { titulo: 'Povoamento concluído' });
}

module.exports = { executar };
