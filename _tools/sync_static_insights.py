#!/usr/bin/env python3
"""
Sincroniza todas as páginas estáticas de matérias (insights/*.html) com:
- Favicon unificado (../favicon.svg)
- Design tokens e acessibilidade (../assets/site-theme.css)
- Header, menu hambúrguer e rodapé institucional compartilhados (../assets/site-chrome.js)
- Atributos width/height e decoding="async" em imagens que ainda não possuem dimensões explícitas

Idempotente: pode ser executado novamente sem duplicar tags.
"""
import glob
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INSIGHTS_DIR = ROOT / "insights"

SHARED_HEAD_BLOCK = """  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <link rel="stylesheet" href="../assets/site-theme.css">
  <script src="../assets/site-chrome.js"></script>"""

SHARED_HEADER_MOUNT = """  <!-- Header Compartilhado Motionflix -->
  <div id="site-header-mount"></div>
  <script>
    MotionflixChrome.renderHeader({
      page: 'article',
      basePath: '../',
      showShareButton: true,
      topClass: 'top-[3px]',
      addSpacer: true,
      skipTarget: '#main-article'
    });
  </script>"""

SHARED_FOOTER_MOUNT = """  <!-- Rodapé Institucional Compartilhado -->
  <div id="site-footer-mount"></div>
  <script>
    MotionflixChrome.renderFooter({ basePath: '../' });
  </script>"""


def add_missing_img_dims(html: str) -> str:
    def repl(match: re.Match) -> str:
        tag = match.group(0)
        has_w = re.search(r'\bwidth\s*=', tag) is not None
        has_h = re.search(r'\bheight\s*=', tag) is not None
        has_dec = re.search(r'\bdecoding\s*=', tag) is not None
        additions = []
        if not has_w or not has_h:
            if "daniel_souza.jpg" in tag or "w-10 h-10" in tag or "w-12 h-12" in tag or "w-8 h-8" in tag:
                if not has_w:
                    additions.append('width="48"')
                if not has_h:
                    additions.append('height="48"')
            else:
                if not has_w:
                    additions.append('width="1200"')
                if not has_h:
                    additions.append('height="675"')
        if not has_dec:
            additions.append('decoding="async"')
        if not additions:
            return tag
        insert_str = " " + " ".join(additions)
        if tag.endswith("/>"):
            return tag[:-2] + insert_str + " />"
        return tag[:-1] + insert_str + ">"

    return re.sub(r"<img\b[^>]*>", repl, html)


def sync_file(path: Path) -> bool:
    original = path.read_text(encoding="utf-8")
    html = original

    # 1. Inject favicon + shared CSS/JS in <head> (idempotent)
    if "../assets/site-chrome.js" not in html:
        html = html.replace("</head>", SHARED_HEAD_BLOCK + "\n</head>", 1)

    # 2. Replace hardcoded header + spacer with shared chrome mount
    header_pattern = re.compile(
        r"  <!-- Unified Portuguese Header with Crisp SVG Icons -->\s*<header[\s\S]*?</header>\s*<div class=\"h-\[67px\]\"></div>",
        re.MULTILINE,
    )
    if header_pattern.search(html):
        html = header_pattern.sub(SHARED_HEADER_MOUNT, html, count=1)

    # 3. Ensure <main> has id="main-article" for skip-link
    html = re.sub(r"<main\s+class=\"", '<main id="main-article" class="', html, count=1)

    # 4. Inject shared footer after </main> (idempotent)
    if 'id="site-footer-mount"' not in html:
        html = html.replace("</main>", "</main>\n\n" + SHARED_FOOTER_MOUNT, 1)

    # 5. Ensure all <img> elements have explicit width/height + decoding
    html = add_missing_img_dims(html)

    if html != original:
        path.write_text(html, encoding="utf-8")
        return True
    return False


def main():
    files = sorted(INSIGHTS_DIR.glob("*.html"))
    updated = 0
    for f in files:
        if sync_file(f):
            updated += 1
            print(f"Synced: {f.relative_to(ROOT)}")
    print(f"Done. {updated}/{len(files)} static article pages updated.")


if __name__ == "__main__":
    main()
