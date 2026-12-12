const express = require('express');
const controller = require('../controllers/reservaController');
const router = express.Router();

router.get('/', controller.listar);
router.get('/nova/:equipamentoId', controller.exibirFormulario);
router.post('/nova/:equipamentoId', controller.criar);
router.post('/:id/status', controller.alterarStatus);

module.exports = router;
