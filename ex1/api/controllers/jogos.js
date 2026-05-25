const Jogo = require('../models/jogo')

exports.listJogos = async (req, res) => {
  try {
    const { editora } = req.query
    if (editora) {
      const jogos = await Jogo.find(
        { 'editoras.name': editora },
        { _id: 1, name: 1, year: 1 }
      )
      return res.json(jogos)
    }
    const jogos = await Jogo.find({}, { _id: 1, name: 1, year: 1, category: 1, minPlayers: 1 })
    res.json(jogos)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.getJogo = async (req, res) => {
  try {
    const jogo = await Jogo.findById(req.params.id)
    if (!jogo) return res.status(404).json({ error: 'Jogo não encontrado' })
    res.json(jogo)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.listAutores = async (req, res) => {
  try {
    const result = await Jogo.aggregate([
      { $unwind: '$autores' },
      { $group: {
        _id: '$autores.name',
        jogos: { $push: { id: '$_id', name: '$name' } }
      }},
      { $sort: { _id: 1 } },
      { $project: { _id: 0, nome: '$_id', jogos: 1 } }
    ])
    res.json(result)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.listCategorias = async (req, res) => {
  try {
    const result = await Jogo.aggregate([
      { $group: {
        _id: '$category',
        jogos: { $push: { id: '$_id', name: '$name' } }
      }},
      { $sort: { _id: 1 } },
      { $project: { _id: 0, categoria: '$_id', jogos: 1 } }
    ])
    res.json(result)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.createJogo = async (req, res) => {
  try {
    const jogo = new Jogo(req.body)
    const saved = await jogo.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

exports.updateJogo = async (req, res) => {
  try {
    const updated = await Jogo.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    )
    if (!updated) return res.status(404).json({ error: 'Jogo não encontrado' })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

exports.deleteJogo = async (req, res) => {
  try {
    const deleted = await Jogo.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ error: 'Jogo não encontrado' })
    res.json({ message: 'Jogo removido' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}
