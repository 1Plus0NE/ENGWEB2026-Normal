import json
import os

with open('jogos.json', 'r', encoding='utf-8') as f:
    jogos = json.load(f)

for jogo in jogos:
    jogo['_id'] = jogo.pop('id')

with open('jogos.json', 'w', encoding='utf-8') as f:
    json.dump(jogos, f, indent=2, ensure_ascii=False)

