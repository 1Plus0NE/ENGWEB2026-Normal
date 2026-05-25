# ENGWEB2026-Normal

# Exercício 1: Jogos de Tabuleiro (API de dados)

Para o setup do primeiro exercício começou-se por criar um script em `python` (`handle_json.py`) que renomeia o campo `id` para `_id` em cada documento do dataset fornecido `jogos.json`, tornando-o compatível com o identificador nativo do MongoDB.
Para a persistência de dados utilizou-se o mongodb, cuja base de dados criada chama-se `jogostabuleiro` com uma única coleção `jogos`.
Para as queries solicitadas temos que:

## Q1: Quantos jogos estão registados na base de dados?
db.jogos.countDocuments()

## Q2: Quantos jogos pertencem à categoria "Family"?
db.jogos.countDocuments({ category: "Family" })

## Q3: Lista de autores (ordenada alfabeticamente e sem repetições)
db.jogos.aggregate([
  { $unwind: "$autores" },
  { $group: { _id: "$autores.name" } },
  { $sort: { _id: 1 } },
  { $project: { _id: 0, autor: "$_id" } }
])

## Q4: Distribuição de jogos por ano de lançamento
db.jogos.aggregate([
  { $group: { _id: "$year", total: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

## Q5: Distribuição de jogos por editora
db.jogos.aggregate([
  { $unwind: "$editoras" },
  { $group: { _id: "$editoras.name", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

Finalmente no exercício 1, foi implementado servidor API de Dados, tendo sido desenvolvidas rotas pedidas:

- GET /jogos : devolve uma lista com todos os jogos (campos: id (ou _id ), name , year , category , minPlayers ); 
- GET /jogos/:id : devolve toda a informação do jogo com o identificador passado na rota (todos os campos); 
- GET /jogos?editora=EEEE : devolve a lista de jogos que foram publicados pela editora EEEE: id (ou _id ), name , year ; 
- GET /autores : devolve a lista dos autores, ordenada alfabeticamente por nome e sem repetições (lista de pares: nome do autor, lista de jogos que criou, cada jogo representado por um par: id, nome); 
- GET /categorias : devolve a lista das categorias, ordenada alfabeticamente e sem repetições (lista de pares: categoria, lista de jogos pertencentes à categoria, cada jogo representado por um par: id, nome); 
- POST /jogos : acrescenta um registo novo à BD, neste caso, um novo jogo; 
- DELETE /jogos/:id : elimina da BD o registo correspondente ao jogo com o identificador passado na rota;

Esta API de dados responde na porta 17000 como definido no enunciado.

### Execução

```bash
cd ex1
docker compose up --build
```

A API fica disponível em `http://localhost:17000/jogos`. A interface Swagger para documentação e teste das rotas está acessível em:

```
http://localhost:17000/api-docs
```

## Exercício 2: Engenharia Reversa - A Minha Lista de Leituras

Para este exercício foi desenvolvido no sentido inverso o servidor API de dados a partir de um `index.hmtl` que contém uma interface em Vue.js para a gestão de uma Lista de Livros a Ler (Reading List), através desta interface, foram definidas as seguintes rotas para o servidor aplicacional de dados:

- `GET /api/livros` — lista todos os livros, com possível query string `?search=X` (pesquisa em título e autor);
- `POST /api/livros` — adiciona um novo livro com os campos: `titulo`, `autor`, `paginas`, `genero`;
- `PUT /api/livros/:id` — altera o estado booleano `lido`;
- `DELETE /api/livros/:id` — remove o registo identificado.

Para a persistência dos dados foi utilizado o MongoDB (base de dados `leituras`, coleção `livros`), tendo sido desenvolvido um script em `python` (`generate_dataset.py`) para gerar o dataset inicial (`mongo-init/dataset.json`) com 10 registos exemplificativos.

O `index.html` foi ajustado para usar URLs relativas (`/api/livros`), sendo o Nginx configurado como reverse proxy para encaminhar os pedidos `/api/` para a API internamente — eliminando problemas de CORS.

### Execução

```bash
cd ex2
docker compose up --build
```

| Serviço | URL |
|---------|-----|
| Interface (Nginx) | `http://localhost:19021` |
| API (direto) | `http://localhost:19020/api/livros` |