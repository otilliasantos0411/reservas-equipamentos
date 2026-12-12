const router = require('express').Router();
const equipamentos = require('../controller/controllerEquipamento.js');
const reservas = require('../controller/controllerReserva.js');
router.get('/:id', equipamentos.detalhar);
router.get('/:id/quantidade', equipamentos.formQuantidade);
router.post('/:id/quantidade', equipamentos.alterarQuantidade);
router.get('/:id/reserva', reservas.formulario);
router.post('/:id/reserva', reservas.criar);
module.exports = router;
