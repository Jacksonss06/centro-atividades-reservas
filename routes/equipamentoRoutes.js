const express = require('express');
const controller = require('../controllers/equipamentoController');
const router = express.Router();

router.get('/', controller.listar);
router.get('/pesquisar', controller.pesquisar);
router.get('/equipamentos/:id', controller.detalhar);
router.get('/equipamentos/:id/alterar', controller.exibirAlteracao);
router.post('/equipamentos/:id/alterar', controller.alterarQuantidade);

module.exports = router;
