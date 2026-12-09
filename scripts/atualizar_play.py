"""Atualiza a nota e o número de avaliações do Google Play na landing page.

Roda no GitHub Actions (ver .github/workflows/atualizar-play.yml). Também baixa o
selo oficial "Disponível no Google Play" se ele ainda não estiver em img/.
"""
import json
import pathlib
import re
import sys
import urllib.request

from google_play_scraper import app

APP_ID = "com.victoroliveiraapps.rodiziosp"
RAIZ = pathlib.Path(__file__).resolve().parent.parent
INDEX = RAIZ / "index.html"
SELO = RAIZ / "img" / "google-play-badge.png"
SELO_URL = "https://play.google.com/intl/en_us/badges/static/images/badges/pt-br_badge_web_generic.png"


def baixar_selo() -> None:
    if SELO.exists():
        return
    with urllib.request.urlopen(SELO_URL, timeout=30) as r:
        SELO.write_bytes(r.read())
    print("Selo do Google Play baixado.")


def atualizar_nota() -> None:
    dados = app(APP_ID, lang="pt", country="br")
    nota = dados.get("score")
    total = dados.get("ratings")
    if not nota or not total:
        print("Play Store não retornou nota; nada a fazer.")
        return

    nota_txt = f"{nota:.1f}"
    avaliacoes = "avaliação" if total == 1 else "avaliações"
    visivel = f"{nota_txt.replace('.', ',')} no Google Play · {total} {avaliacoes}"

    html = INDEX.read_text(encoding="utf-8")
    novo = re.sub(r"<!--play-nota-->.*?<!--/play-nota-->",
                  f"<!--play-nota-->{visivel}<!--/play-nota-->", html, flags=re.S)
    novo = re.sub(r'"ratingValue": "[^"]*"', f'"ratingValue": "{nota_txt}"', novo)
    novo = re.sub(r'"ratingCount": "[^"]*"', f'"ratingCount": "{total}"', novo)

    if novo != html:
        INDEX.write_text(novo, encoding="utf-8")
    print(json.dumps({"nota": nota_txt, "avaliacoes": total}))


if __name__ == "__main__":
    baixar_selo()
    try:
        atualizar_nota()
    except Exception as erro:  # a página continua com o último valor salvo
        print(f"Falha ao ler a Play Store: {erro}", file=sys.stderr)
