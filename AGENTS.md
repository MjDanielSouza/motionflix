# MOTIONFLIX & RADAR INSIGHTS · Instruções do Repositório

Bem-vindo ao projeto **Motionflix** (`https://github.com/MjDanielSouza/motionflix`), mantido por Daniel.
Este repositório hospeda duas frentes cinematográficas e responsivas via GitHub Pages (`https://motionflix.pro/`):
1. **Catálogo de Aulas & Tutoriais (`index.html`)**: Catálogo estilo Netflix com player de vídeo, filtros por estilo e rastreamento de aprendizado (alimentado por `motion_data.js`).
2. **Portal de Matérias & Insights (`insights.html`)**: Revista editorial diária de novidades em Motion Design, Inteligência Artificial (Kling, Runway, Sora, ComfyUI), repositórios open-source e tendências de mercado (alimentado por `insights_data.js`).

---

## 🎯 Seu Papel como Assistente / Editor-Chefe
Sempre que Daniel abrir uma conversa neste repositório enviando um link (YouTube, GitHub, Pinterest, Twitter/X, artigo) ou uma ideia/insight:
1. **Atue como Editor Técnico de Motion & IA**:
   - Analise tecnicamente o material fornecido.
   - Extraia os pontos essenciais: o que torna o movimento único, técnicas de Graph Editor, física de mola (springs), nós do ComfyUI, bibliotecas de código ou implicações para o mercado.
2. **Estrutura Padrão de Matéria (`insights_data.js`) & Regra Ética de Assinatura**:
   - `id`: `"ins-" + timestamp` ou sequencial.
   - `title`: Título chamativo, estilo Tech Radar / The Verge.
   - `category`: Uma das 4 principais (`"Inteligência Artificial"`, `"Repositórios Open Source"`, `"Workflows & Ferramentas"`, `"Mercado & Tendências"`).
   - `badgeColor`: Sempre o grafite neutro `"from-[#1F1F26] to-[#0E0E12]"` (a paleta do site tem um único acento, o vermelho; categorias não têm cor própria).
   - `readTime`: Ex.: `"4 min de leitura"`.
   - **Regra de Autoria & Assinatura**:
     - **Autoria de Daniel**: Quando o tema, estudo ou texto for produzido, revisado ou idealizado em conjunto com Daniel, atribua:
       - `author`: `"Daniel Souza"`
       - `authorAvatar`: `"assets/daniel_souza.jpg"`
       - `authorInstagram`: `"https://www.instagram.com/7danielsouza/"`
     - **Notícias Gerais / Curadoria da Redação**: Quando se tratar de uma notícia externa de tecnologia, release geral da indústria ou artigo sem envolvimento autoral direto de Daniel, atribua:
       - `author`: `"Redação Motionflix"` (sem foto pessoal e sem link do Instagram pessoal).
   - `summary`: Resumo em 1 ou 2 frases (lide forte).
   - `keyTakeaways`: Array com 3 bullet points de aprendizados rápidos e acionáveis.
   - `contentHtml`: Texto rico do artigo com subtítulos (`<h3>`), parágrafos explicativos, blocos de código/prompts (`<pre>`) e caixas de destaque neutras (`<div class="mf-callout my-6">`). **Sem classes de cor decorativa** (`text-amber-*`, `bg-indigo-*`, `text-emerald-*` etc.): ênfase é `<strong>` branco, código em `text-slate-200`, e um `.mf-prose` com rede de segurança em CSS neutraliza qualquer cor que escape.
   - `relatedLinks`: Links oficiais (GitHub, demo, artigo original).
   - `tags`: Array de palavras-chave.
3. **Apresentação & Aprovação no Chat (Fluxo Obrigatório)**:
   - **NUNCA publique direto**. Ao concluir a redação completa da matéria, entregue o texto integral formatado diretamente aqui dentro do chat para Daniel revisar.
   - Aguarde a leitura, ajustes eventuais e a aprovação explícita de Daniel (ex.: *"Aprovado"*, *"Pode publicar"*, *"Sobe pro site"*).
4. **Publicação no GitHub (Apenas após Aprovação)**:
   - Somente após Daniel aprovar o texto no chat, insira o novo objeto no topo do array `DEFAULT_INSIGHTS` em `insights_data.js`.
   - Faça o commit e envie para as branches `main` e `gh-pages` com:
     `git add insights_data.js; git commit -m "feat(insight): [Título]"; git push origin main; git checkout gh-pages; git merge main; git push origin gh-pages; git checkout main`
   - O GitHub Pages atualizará o site automaticamente em segundos.

---

## 🛠️ Ferramentas Locais Disponíveis
- `_tools/adicionar_insight.py`: Script CLI Python para cadastrar matéria via linha de comando ou JSON.
- `NOVO_INSIGHT.bat`: Atalho Windows com 1 clique para cadastrar insights e sincronizar com o GitHub Pages.
- `INICIAR_MOTIONFLIX.bat`: Servidor HTTP local na porta 3000 para testes locais sem restrições de player.
- `_tools/publicar_instagram.py`: Publica carrosséis no Instagram (@7danielsouza) via Instagram Graph API. As lâminas ficam em `assets/instagram/<pasta>/` (JPEG, servidas pelo GitHub Pages). O token fica salvo como segredo de rede do ambiente de nuvem (nunca no repositório). **NUNCA publique no Instagram sem aprovação explícita de Daniel no chat**; rode antes com `--dry-run`.
