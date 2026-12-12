const router = require('express').Router();
const reservas = require('../controller/controllerReserva.js');
router.get('/', reservas.listar);
router.post('/:id/status', reservas.alterarStatus);
module.exports = router;
