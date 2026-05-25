#!/bin/bash

mongoimport --host localhost --db leituras --collection livros --type json --file /docker-entrypoint-initdb.d/dataset.json --jsonArray

mongosh leituras --eval '
  print("Total de livros: " + db.livros.countDocuments());
  db.livros.findOne();
  print("Import concluído.");
'
