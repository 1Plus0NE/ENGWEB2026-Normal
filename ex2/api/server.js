const express = require('express')
const mongoose = require('mongoose')
const livrosRoutes = require('./routes/livrosRoutes')

const app = express()
const PORT = process.env.PORT || 19020
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/leituras'

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/', livrosRoutes)

mongoose.connect(MONGO_URL)
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor à escuta na porta ${PORT}...`))
  })
  .catch(err => console.error('Erro ao ligar ao MongoDB:', err))
