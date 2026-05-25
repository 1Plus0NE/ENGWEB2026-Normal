import json
import random

livros = [
    {"titulo": "O Senhor dos Anéis", "autor": "J.R.R. Tolkien", "paginas": 1178, "genero": "Fantasia"},
    {"titulo": "1984", "autor": "George Orwell", "paginas": 328, "genero": "Distopia"},
    {"titulo": "Dune", "autor": "Frank Herbert", "paginas": 688, "genero": "Ficção Científica"},
    {"titulo": "O Nome da Rosa", "autor": "Umberto Eco", "paginas": 502, "genero": "Mistério"},
    {"titulo": "Cem Anos de Solidão", "autor": "Gabriel García Márquez", "paginas": 432, "genero": "Realismo Mágico"},
    {"titulo": "O Apanhador no Campo de Centeio", "autor": "J.D. Salinger", "paginas": 277, "genero": "Ficção"},
    {"titulo": "Sapiens", "autor": "Yuval Noah Harari", "paginas": 443, "genero": "Não-ficção"},
    {"titulo": "O Hobbit", "autor": "J.R.R. Tolkien", "paginas": 310, "genero": "Fantasia"},
    {"titulo": "Fundação", "autor": "Isaac Asimov", "paginas": 255, "genero": "Ficção Científica"},
    {"titulo": "Crime e Castigo", "autor": "Fiódor Dostoiévski", "paginas": 671, "genero": "Clássico"},
]

random.seed(42)
dataset = []
for livro in livros:
    dataset.append({
        "titulo": livro["titulo"],
        "autor": livro["autor"],
        "paginas": livro["paginas"],
        "genero": livro["genero"],
        "lido": random.choice([True, False])
    })

with open("mongo-init/dataset.json", "w", encoding="utf-8") as f:
    json.dump(dataset, f, indent=2, ensure_ascii=False)

