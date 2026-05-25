const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/livros')

router.get('/api/livros', ctrl.listLivros)
router.post('/api/livros', ctrl.createLivro)
router.put('/api/livros/:id', ctrl.updateLivro)
router.delete('/api/livros/:id', ctrl.deleteLivro)

module.exports = router
