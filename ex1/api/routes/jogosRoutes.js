const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/jogos')

router.get('/jogos', ctrl.listJogos)
router.get('/autores', ctrl.listAutores)
router.get('/categorias', ctrl.listCategorias)
router.get('/jogos/:id', ctrl.getJogo)
router.post('/jogos', ctrl.createJogo)
router.put('/jogos/:id', ctrl.updateJogo)
router.delete('/jogos/:id', ctrl.deleteJogo)

module.exports = router
