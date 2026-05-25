#!/bin/bash

mongoimport --host localhost --db jogostabuleiro --collection jogos --type json --file /docker-entrypoint-initdb.d/jogos.json --jsonArray

mongosh jogostabuleiro --eval '
  print("Total de jogos: " + db.jogos.countDocuments());
  db.jogos.findOne();
  db.jogos.createIndex({ "category": 1 });
  db.jogos.createIndex({ "name": "text", "descriptionEN": "text" });
  print("Indexes criados com sucesso.");
'
