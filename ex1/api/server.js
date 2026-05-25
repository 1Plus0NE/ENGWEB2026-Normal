const express = require('express')
const mongoose = require('mongoose')
const jogosRoutes = require('./routes/jogosRoutes')
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')
const swaggerDocument = YAML.load('./swagger.yaml')

const app = express()
const PORT = process.env.PORT || 17000
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/jogostabuleiro'

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/', jogosRoutes)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

mongoose.connect(MONGO_URL)
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor à escuta na porta ${PORT}...`))
  })
  .catch(err => console.error('Erro ao ligar ao MongoDB:', err))
