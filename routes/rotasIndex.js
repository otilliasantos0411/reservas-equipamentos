const express = require('express');
const router = express.Router();
const controllerIndex = require('../controller/controllerIndex.js');

router.get('/', controllerIndex.get_tela_principal);
router.get('/pesquisa', controllerIndex.pesquisa);
router.get('/dashboard', controllerIndex.dashboard);
router.post('/povoamento', controllerIndex.povoamento);

module.exports = router;
