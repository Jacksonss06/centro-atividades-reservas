const { Equipamento } = require('../models');

const camposCard = 'nome categoria quantidade_disponivel';

async function listar(req, res) {
  const equipamentos = await Equipamento.find()
    .select(camposCard)
    .sort({ nome: 1 })
    .limit(6)
    .lean();
  res.render('equipamentos/index', { titulo: 'Centro de Atividades', equipamentos });
}

async function pesquisar(req, res) {
  const termo = (req.query.termo || '').trim();
  if (!termo) return res.redirect('/');

  const equipamentos = await Equipamento.find({ $text: { $search: termo } })
    .select(camposCard)
    .sort({ nome: 1 })
    .limit(6)
    .lean();
  return res.render('equipamentos/pesquisa', {
    titulo: `Resultados para "${termo}"`,
    termo,
    equipamentos,
  });
}

async function detalhar(req, res) {
  const equipamento = await Equipamento.findById(req.params.id).lean();
  if (!equipamento) return res.status(404).render('erro', {
    titulo: 'Equipamento não encontrado',
    mensagem: 'O equipamento informado não existe.',
  });
  return res.render('equipamentos/detalhes', { titulo: 'Detalhes do Equipamento', equipamento });
}

async function exibirAlteracao(req, res) {
  const equipamento = await Equipamento.findById(req.params.id)
    .select('nome quantidade_disponivel')
    .lean();
  if (!equipamento) return res.redirect('/');
  return res.render('equipamentos/alterar', { titulo: 'Alterar quantidade', equipamento });
}

async function alterarQuantidade(req, res) {
  const quantidade = Number(req.body.quantidade_disponivel);
  if (!Number.isInteger(quantidade) || quantidade < 0) {
    throw new Error('A quantidade disponível deve ser um número inteiro maior ou igual a zero.');
  }
  await Equipamento.findByIdAndUpdate(req.params.id, {
    $set: { quantidade_disponivel: quantidade },
  }, { runValidators: true });
  res.redirect(`/equipamentos/${req.params.id}`);
}

module.exports = { listar, pesquisar, detalhar, exibirAlteracao, alterarQuantidade };
