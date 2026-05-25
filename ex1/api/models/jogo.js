const mongoose = require('mongoose')

const AutorSchema = new mongoose.Schema({
  id: String,
  name: String
}, { _id: false })

const EditoraSchema = new mongoose.Schema({
  id: String,
  name: String,
  country: String
}, { _id: false })

const MecanicaSchema = new mongoose.Schema({
  id: String,
  name: String
}, { _id: false })

const PremioSchema = new mongoose.Schema({
  id: String,
  name: String,
  year: Number
}, { _id: false })

const JogoSchema = new mongoose.Schema({
  _id: { type: String },
  name: { type: String, required: true },
  year: Number,
  category: String,
  minPlayers: Number,
  maxPlayers: Number,
  playingTimeMinutes: Number,
  descriptionEN: String,
  autores: [AutorSchema],
  editoras: [EditoraSchema],
  mecanicas: [MecanicaSchema],
  premios: [PremioSchema]
}, { versionKey: false })

module.exports = mongoose.model('Jogo', JogoSchema, 'jogos')
