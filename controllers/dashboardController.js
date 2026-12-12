const { Equipamento } = require('../models');

async function exibir(req, res) {
  const [
    total,
    indisponiveis,
    baixaDisponibilidade,
    disponiveis,
    audio,
    video,
    informatica,
  ] = await Promise.all([
    Equipamento.countDocuments(),
    Equipamento.countDocuments({ quantidade_disponivel: 0 }),
    Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } }),
    Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } }),
    Equipamento.countDocuments({ categoria: 'AUDIO' }),
    Equipamento.countDocuments({ categoria: 'VIDEO' }),
    Equipamento.countDocuments({ categoria: 'INFORMATICA' }),
  ]);

  res.render('dashboard/index', {
    titulo: 'Dashboard de Equipamentos',
    dados: { total, indisponiveis, baixaDisponibilidade, disponiveis, audio, video, informatica },
  });
}

module.exports = { exibir };
