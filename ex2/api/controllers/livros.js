const Livro = require('../models/livro')

exports.listLivros = async (req, res) => {
  try {
    const { search } = req.query
    const query = search
      ? { $or: [
          { titulo: { $regex: search, $options: 'i' } },
          { autor: { $regex: search, $options: 'i' } }
        ]}
      : {}
    const livros = await Livro.find(query)
    res.json(livros)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.createLivro = async (req, res) => {
  try {
    const livro = new Livro(req.body)
    const saved = await livro.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

exports.updateLivro = async (req, res) => {
  try {
    const updated = await Livro.findByIdAndUpdate(
      req.params.id,
      { $set: { lido: req.body.lido } },
      { new: true }
    )
    if (!updated) return res.status(404).json({ error: 'Livro não encontrado' })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

exports.deleteLivro = async (req, res) => {
  try {
    const deleted = await Livro.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ error: 'Livro não encontrado' })
    res.json({ message: 'Livro removido' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}
