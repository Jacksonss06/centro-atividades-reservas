const express = require('express');
const controller = require('../controllers/povoamentoController');
const router = express.Router();

router.get('/', (req, res) => res.render('povoamento/index', { titulo: 'Povoamento inicial' }));
router.post('/', controller.executar);

module.exports = router;
