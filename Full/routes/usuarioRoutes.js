const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.post('/cadastrar', usuarioController.cadastrar);
router.post('/login', usuarioController.login);
router.get('/', usuarioController.listar);
router.get('/listar', usuarioController.listar);
router.get('/:id', usuarioController.buscarPorId);
router.delete('/:id', usuarioController.excluir);

module.exports = router;
