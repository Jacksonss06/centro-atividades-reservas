const { Participante, Espaco, Reserva, Equipamento } = require('../models');

async function exibirFormulario(req, res) {
  const [equipamento, espacos] = await Promise.all([
    Equipamento.findById(req.params.equipamentoId)
      .select('nome categoria quantidade_disponivel')
      .lean(),
    Espaco.findAll({ order: [['nome', 'ASC']] }),
  ]);
  if (!equipamento) return res.redirect('/');
  return res.render('reservas/nova', { titulo: 'Realização de Reserva', equipamento, espacos });
}

async function criar(req, res) {
  const equipamento = await Equipamento.findById(req.params.equipamentoId)
    .select('nome quantidade_disponivel')
    .lean();
  if (!equipamento || equipamento.quantidade_disponivel <= 0) {
    throw new Error('Equipamento indisponível para reserva.');
  }

  const quantidade = Number(req.body.quantidade);
  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > equipamento.quantidade_disponivel) {
    throw new Error('Quantidade de reserva inválida.');
  }

  const participante = await Participante.findOne({ order: [['id', 'ASC']] });
  if (!participante) throw new Error('Execute o povoamento antes de realizar uma reserva.');

  const reserva = await Reserva.create({
    data_uso: req.body.data_uso,
    periodo: req.body.periodo,
    quantidade,
    status: 'PENDENTE',
    equipamento_mongodb_id: equipamento._id.toString(),
    participante_id: participante.id,
    espaco_id: Number(req.body.espaco_id),
  });

  const reservaCompleta = await Reserva.findByPk(reserva.id, {
    include: [Participante, Espaco],
  });
  res.render('reservas/confirmacao', {
    titulo: 'Reserva Realizada',
    reserva: reservaCompleta,
    equipamento,
  });
}

async function listar(req, res) {
  const [reservas, espacos] = await Promise.all([
    Reserva.findAll({
      include: [Participante, Espaco],
      order: [['criado_em', 'DESC']],
    }),
    Espaco.findAll({ order: [['nome', 'ASC']] }),
  ]);

  const ids = reservas.map((reserva) => reserva.equipamento_mongodb_id);
  const equipamentos = await Equipamento.find({ _id: { $in: ids } })
    .select('nome')
    .lean();
  const nomes = new Map(equipamentos.map((item) => [item._id.toString(), item.nome]));

  const contagens = await Reserva.findAll({
    attributes: ['espaco_id', [Reserva.sequelize.fn('COUNT', Reserva.sequelize.col('id')), 'total']],
    group: ['espaco_id'],
    raw: true,
  });
  const totaisPorEspaco = new Map(contagens.map((item) => [Number(item.espaco_id), Number(item.total)]));

  res.render('reservas/index', {
    titulo: 'Gerenciamento de Reservas',
    reservas,
    espacos,
    nomes,
    totaisPorEspaco,
  });
}

async function alterarStatus(req, res) {
  const statusPermitidos = ['PENDENTE', 'CONFIRMADA', 'CANCELADA'];
  if (!statusPermitidos.includes(req.body.status)) throw new Error('Status inválido.');
  await Reserva.update({ status: req.body.status }, { where: { id: req.params.id } });
  res.redirect('/reservas');
}

module.exports = { exibirFormulario, criar, listar, alterarStatus };
