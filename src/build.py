"""Monta o index.html a partir de src/template.html, das imagens em assets/ e dos dados iniciais em dados/.
Uso: python src/build.py
"""
import json, pathlib

raiz = pathlib.Path(__file__).resolve().parent.parent
modelo = (raiz / "src" / "template.html").read_text(encoding="utf-8")
desenhos = (raiz / "assets" / "desenhos.json").read_text(encoding="utf-8")
sprites = json.loads((raiz / "assets" / "sprites.json").read_text(encoding="utf-8"))
caes = json.loads((raiz / "dados" / "caes.json").read_text(encoding="utf-8"))
config = json.loads((raiz / "dados" / "config.json").read_text(encoding="utf-8"))

saida = (modelo
         .replace("__DOGS__", desenhos)
         .replace("__SPR__", json.dumps(sprites))
         .replace("__SEED_DOGS__", json.dumps(caes, ensure_ascii=False))
         .replace("__SEED_CFG__", json.dumps(config, ensure_ascii=False)))
assert "__" not in "".join(t for t in ("__DOGS__", "__SPR__", "__SEED_DOGS__", "__SEED_CFG__") if t in saida), "marcador sem substituir"
(raiz / "index.html").write_text(saida, encoding="utf-8")
print("index.html gerado:", len(saida), "caracteres")
