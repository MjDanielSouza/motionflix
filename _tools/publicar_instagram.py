#!/usr/bin/env python3
"""
Publica um carrossel no Instagram (@7danielsouza) pela Instagram Graph API da Meta.

Como funciona
- A Meta só aceita imagens por URL pública e em JPEG. Por isso as lâminas ficam no
  próprio site, em assets/instagram/<pasta>/, e são lidas pelo GitHub Pages.
- O token NÃO fica no repositório. Nas sessões em nuvem do Claude Code ele está salvo
  como segredo de rede do ambiente e é anexado automaticamente às chamadas para
  graph.facebook.com. Fora dela, defina a variável INSTAGRAM_ACCESS_TOKEN.

Uso
  1) Preparar (converte PNG em JPEG dentro de assets/instagram/<pasta>/):
     python3 _tools/publicar_instagram.py preparar --pasta envato-mcp slides/*.png
  2) Commitar e enviar para main/gh-pages (o Pages precisa servir as imagens).
  3) Conferir sem publicar:
     python3 _tools/publicar_instagram.py publicar --pasta envato-mcp --legenda legenda.txt --dry-run
  4) Publicar:
     python3 _tools/publicar_instagram.py publicar --pasta envato-mcp --legenda legenda.txt
"""
import argparse
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://mjdanielsouza.github.io/motionflix"
IG_ID = os.getenv("INSTAGRAM_BUSINESS_ID", "17841401841523774")  # @7danielsouza
API = f"https://graph.facebook.com/{os.getenv('META_API_VERSION', 'v21.0')}"
TOKEN = os.getenv("INSTAGRAM_ACCESS_TOKEN", "proxy-injected")  # o proxy substitui o placeholder


def graph(method, path, params=None):
    data = urllib.parse.urlencode(params or {}).encode()
    url = f"{API}/{path}"
    if method == "GET" and params:
        url += "?" + data.decode()
        data = None
    req = urllib.request.Request(url, data=data if method == "POST" else None, method=method,
                                 headers={"Authorization": f"Bearer {TOKEN}"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"Erro da Meta ({e.code}): {e.read().decode()}")


def preparar(pasta, imagens):
    from PIL import Image
    destino = ROOT / "assets" / "instagram" / pasta
    destino.mkdir(parents=True, exist_ok=True)
    for i, src in enumerate(sorted(imagens), 1):
        out = destino / f"{i:02d}.jpg"
        Image.open(src).convert("RGB").save(out, "JPEG", quality=92, optimize=True, progressive=True)
        print(f"  {src} -> {out.relative_to(ROOT)}")
    print(f"\n{len(imagens)} lâminas prontas. Agora commite e envie para main/gh-pages antes de publicar.")


def aguardar(container_id):
    for _ in range(30):
        status = graph("GET", container_id, {"fields": "status_code"}).get("status_code")
        if status == "FINISHED":
            return
        if status in ("ERROR", "EXPIRED"):
            raise SystemExit(f"Container {container_id} com status {status}.")
        time.sleep(4)
    raise SystemExit(f"Tempo esgotado esperando o container {container_id}.")


def publicar(pasta, legenda_path, dry_run):
    arquivos = sorted((ROOT / "assets" / "instagram" / pasta).glob("*.jpg"))
    if not 2 <= len(arquivos) <= 10:
        raise SystemExit(f"Carrossel precisa de 2 a 10 JPEGs em assets/instagram/{pasta}/ (achei {len(arquivos)}).")
    legenda = Path(legenda_path).read_text(encoding="utf-8").strip()
    if len(legenda) > 2200:
        raise SystemExit(f"Legenda com {len(legenda)} caracteres; o limite do Instagram é 2.200.")
    urls = [f"{SITE}/{a.relative_to(ROOT).as_posix()}" for a in arquivos]

    conta = graph("GET", IG_ID, {"fields": "username"})
    cota = graph("GET", f"{IG_ID}/content_publishing_limit", {"fields": "quota_usage,config"})["data"][0]
    print(f"Conta: @{conta['username']} · posts nas últimas 24h: {cota['quota_usage']}/{cota['config']['quota_total']}")
    print("Lâminas:\n  " + "\n  ".join(urls))
    print(f"Legenda: {len(legenda)} caracteres")
    if dry_run:
        print("\n[DRY RUN] Nada foi publicado.")
        return

    print("\n1/3 Criando as lâminas na Meta...")
    filhos = []
    for u in urls:
        cid = graph("POST", f"{IG_ID}/media", {"image_url": u, "is_carousel_item": "true"})["id"]
        aguardar(cid)
        filhos.append(cid)
        print(f"  ok {u.rsplit('/', 1)[-1]}")

    print("2/3 Montando o carrossel...")
    carrossel = graph("POST", f"{IG_ID}/media", {"media_type": "CAROUSEL", "children": ",".join(filhos), "caption": legenda})["id"]
    aguardar(carrossel)

    print("3/3 Publicando...")
    post_id = graph("POST", f"{IG_ID}/media_publish", {"creation_id": carrossel})["id"]
    link = graph("GET", post_id, {"fields": "permalink"}).get("permalink", "")
    print(f"\nPublicado! {link}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p1 = sub.add_parser("preparar")
    p1.add_argument("--pasta", required=True)
    p1.add_argument("imagens", nargs="+")
    p2 = sub.add_parser("publicar")
    p2.add_argument("--pasta", required=True)
    p2.add_argument("--legenda", required=True)
    p2.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    preparar(a.pasta, a.imagens) if a.cmd == "preparar" else publicar(a.pasta, a.legenda, a.dry_run)
