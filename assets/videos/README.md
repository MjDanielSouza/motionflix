# assets/videos

Loop do hero da Home (`index.html` · `#hero-section`).

| Arquivo | Uso |
| --- | --- |
| `hero-loop.webm` | Fonte preferida (`<source type="video/webm">`, VP9, 1280px, sem áudio) |
| `hero-loop.mp4` | Fallback H.264 (`faststart`, 1280px, sem áudio) |
| `hero-poster.jpg` | `poster` do `<video>` e imagem exibida enquanto o vídeo não toca |

Gerado com Seedance 2.5 (Magnific) a partir de um prompt abstrato de motion design
(pílulas de vidro, curvas bezier, playhead vermelho) e re-encodado com ffmpeg.
Para trocar: substitua os três arquivos mantendo os nomes; o `<video>` usa
`preload="metadata"`, `muted loop playsinline` e pausa fora da tela.
