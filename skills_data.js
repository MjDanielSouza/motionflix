/**
 * MOTIONFLIX · SKILLS & REPOS
 * Tutoriais escritos a partir de posts do Instagram (Reels, carrosséis, PDFs/iscas)
 * que indicam skills, repositórios, workflows e ferramentas.
 *
 * Cada tutorial novo entra no TOPO do array DEFAULT_SKILL_TUTORIALS.
 *
 * Estrutura de um tutorial:
 * {
 *   id: "sk-<timestamp>",
 *   slug: "url-amigavel-do-tutorial",          // usado em skills.html#/slug
 *   title: "Título direto, estilo tutorial",
 *   summary: "Lide em 1-2 frases: o que você vai conseguir fazer.",
 *   category: "Claude Code & Skills" | "Animação em Código" | "IA Generativa" | "Automação & Workflows",
 *   difficulty: "Iniciante" | "Intermediário" | "Avançado",
 *   duration: "40 min",                         // tempo para executar o tutorial
 *   date: "29 de novembro de 2026",
 *   icon: "🎬",                                 // emoji da capa
 *   accent: "from-emerald-500 to-cyan-500",     // gradiente Tailwind da capa
 *   coverImage: "",                             // opcional (URL). Vazio = capa em gradiente
 *   author / authorAvatar / authorInstagram,    // segue a Regra de Autoria do AGENTS.md
 *   source: {                                   // crédito obrigatório do post original
 *     platform: "Instagram", creator: "Nome", handle: "@perfil",
 *     postUrl: "https://www.instagram.com/p/...", materialUrl: "https://..."
 *   },
 *   requirements: ["Node.js 22+", ...],
 *   tools: [{ name, type: "Repositório"|"Skill"|"Ferramenta"|"Plataforma"|"Biblioteca"|"Documentação",
 *             url, description, price, license }],
 *   intro: "<p>HTML de abertura</p>",
 *   steps: [{ title, body: "<p>HTML</p>", code: "comando", codeLabel: "Terminal", tip: "dica" }],
 *   library: { title, description, items: [{ name, badge, description, link }] },  // opcional
 *   prompts: [{ title, description, text }],
 *   checklist: ["..."],
 *   tags: ["..."]
 * }
 */

const DEFAULT_SKILL_TUTORIALS = [
  {
    id: "sk-1795986000000",
    slug: "hyperframes-claude-code-17-efeitos",
    title: "HyperFrames + Claude Code: 17 efeitos de Reels feitos só com prompt (e zero editor)",
    summary: "Monte o ambiente do HyperFrames, instale as skills no Claude Code e aplique efeitos como Orbit, Frame Break e Chart Grow direto no seu vídeo bruto, renderizando o MP4 pelo terminal.",
    category: "Claude Code & Skills",
    difficulty: "Intermediário",
    duration: "45 min",
    date: "29 de novembro de 2026",
    icon: "🎬",
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    coverImage: "",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "Instagram",
      creator: "Fabiano",
      handle: "",
      postUrl: "",
      materialUrl: "https://fabiano.app"
    },
    requirements: [
      "Node.js 22 ou mais novo",
      "FFmpeg instalado no sistema",
      "Claude Code (plano Claude Pro)",
      "Um vídeo vertical bruto (1080×1920, fundo liso de preferência)"
    ],
    tools: [
      {
        name: "HyperFrames",
        type: "Repositório",
        url: "https://github.com/heygen-com/hyperframes",
        description: "Framework open source da HeyGen que transforma HTML/CSS/GSAP em MP4, quadro a quadro.",
        price: "Grátis",
        license: "Apache 2.0"
      },
      {
        name: "Skills do HyperFrames",
        type: "Skill",
        url: "https://github.com/heygen-com/hyperframes",
        description: "Ensinam o Claude Code a escrever animações que o HyperFrames renderiza sem erro (grupo Core Skills).",
        price: "Grátis",
        license: "Apache 2.0"
      },
      {
        name: "Claude Code",
        type: "Ferramenta",
        url: "https://claude.com/pricing",
        description: "Agente de código no terminal. É quem escreve cada efeito a partir do seu prompt.",
        price: "Incluso no Claude Pro",
        license: ""
      },
      {
        name: "Catálogo HyperFrames",
        type: "Documentação",
        url: "https://hyperframes.heygen.com/catalog",
        description: "Cerca de 450 blocos prontos (zoom-through, data-chart, camcorder-hud, dolly zoom...).",
        price: "Grátis",
        license: ""
      },
      {
        name: "Remove Background (guia)",
        type: "Documentação",
        url: "https://hyperframes.heygen.com/guides/remove-background",
        description: "Recorte local da pessoa em WebM transparente + placa de fundo, sem conta e sem upload.",
        price: "Grátis",
        license: ""
      },
      {
        name: "Remotion Skills",
        type: "Skill",
        url: "https://www.remotion.dev/docs/agents/skills",
        description: "Alternativa em React: os mesmos efeitos podem ser pedidos em um projeto Remotion.",
        price: "Grátis até 3 pessoas",
        license: "Remotion License"
      },
      {
        name: "Kling",
        type: "Plataforma",
        url: "https://kling.ai/dev/pricing",
        description: "Opcional: gerar só o cenário de fundo (sem pessoa) para Couch Wall, Green Screen e Vertigo.",
        price: "A partir de US$ 6,99/mês",
        license: ""
      }
    ],
    intro: `
      <p>A proposta é simples e poderosa: <strong>nenhum efeito passa por After Effects ou Premiere</strong>. O Claude Code escreve cada efeito em HTML, CSS e GSAP, e o <strong>HyperFrames</strong> (open source, da HeyGen) renderiza esse HTML em MP4. Dos 17 efeitos apresentados no material original, 7 saem 100% de código e 10 precisam apenas do seu recorte, que o próprio HyperFrames faz localmente.</p>
      <p>Para nós, motion designers, o ponto mais interessante é o vocabulário: cada prompt descreve o movimento em <em>quadros, easings, overshoot e camadas</em>, exatamente como pensaríamos no Graph Editor.</p>
    `,
    steps: [
      {
        title: "Confira Node.js e FFmpeg",
        body: "<p>O HyperFrames exige Node.js 22+ e FFmpeg. Se os dois comandos responderem com a versão, pule para o próximo passo. No Mac: <code>brew install node ffmpeg</code>. No Windows: <code>winget install OpenJS.NodeJS.LTS</code> e <code>winget install Gyan.FFmpeg</code>.</p>",
        code: "node -v\nffmpeg -version",
        codeLabel: "Terminal",
        tip: "Feche e reabra o terminal depois de instalar, senão o PATH não atualiza."
      },
      {
        title: "Instale as skills do HyperFrames no Claude Code",
        body: "<p>As skills ensinam o Claude o formato do projeto, quais animações podem ser \"seekadas\" quadro a quadro, o preview e o render. No seletor que abrir, marque o grupo <strong>Core Skills</strong>.</p>",
        code: "npx skills add heygen-com/hyperframes",
        codeLabel: "Terminal",
        tip: "Prefere plugin? claude plugin marketplace add heygen-com/hyperframes e depois claude plugin install hyperframes@hyperframes. Para pedir um vídeo, comece a mensagem com /hyperframes."
      },
      {
        title: "Crie o projeto em volta do seu vídeo bruto",
        body: "<p>Rode na pasta onde está o seu vídeo. O <code>init</code> monta o projeto e o <code>preview</code> abre no navegador para você acompanhar cada efeito enquanto o Claude escreve.</p>",
        code: "npx hyperframes init meu-reels --video bruto.mp4 --non-interactive\ncd meu-reels\nnpx hyperframes preview",
        codeLabel: "Terminal",
        tip: "Grave com fundo liso, luz frontal e celular parado: o recorte do próximo passo fica muito mais limpo."
      },
      {
        title: "Faça o recorte uma única vez",
        body: "<p>Efeitos que colocam algo <em>atrás</em> de você (Orbit, Frame Break, Cover Story, Glass Type...) precisam de duas camadas: <strong>pessoa.webm</strong> (você com fundo transparente) e <strong>fundo.webm</strong> (a placa de fundo). Tudo roda no seu computador, sem upload.</p>",
        code: "npx hyperframes remove-background bruto.mp4 -o pessoa.webm --background-output fundo.webm",
        codeLabel: "Terminal",
        tip: "O modelo gratuito é treinado para pessoas: objetos escuros na mão (microfone, celular) podem sumir. Use --quality best quando o recorte for por cima do próprio vídeo original."
      },
      {
        title: "Cole o prompt-mestre e depois um efeito por mensagem",
        body: "<p>Abra o Claude Code dentro de <code>meu-reels</code>, cole o <strong>prompt-mestre</strong> (seção de prompts abaixo) e só então peça os efeitos, <strong>um por mensagem</strong>, na ordem do vídeo. Use de 2 a 4 efeitos por Reels, com pelo menos 3 segundos de fala limpa entre eles.</p>",
        code: "cd meu-reels\nclaude",
        codeLabel: "Terminal",
        tip: "Peça sempre 2 quadros parados do momento principal antes de renderizar: ajustar imagem parada custa uma mensagem, ajustar animação pronta custa um render."
      },
      {
        title: "Use blocos prontos do catálogo como base",
        body: "<p>Vários efeitos já têm um bloco parecido no catálogo. O <code>add</code> copia o código para o seu projeto e o Claude adapta. Exemplos: <code>zoom-through-transition</code>, <code>data-chart</code>, <code>camcorder-hud</code>, <code>camera-dolly-zoom</code>, <code>hw-boil</code>.</p>",
        code: "npx hyperframes add zoom-through-transition",
        codeLabel: "Terminal",
        tip: "Peça assim: \"instale o bloco camera-dolly-zoom e use como base do efeito Vertigo no meu vídeo, com o meu recorte na frente\"."
      },
      {
        title: "Confira quadro a quadro com snapshot",
        body: "<p>No play o olho perdoa. O <code>snapshot</code> tira fotos de instantes exatos sem renderizar tudo: é ali que aparece o texto embaixo da legenda do Instagram ou o recorte que comeu um dedo.</p>",
        code: "npx hyperframes snapshot meu-reels --at 1.5,4.3,8.0",
        codeLabel: "Terminal",
        tip: ""
      },
      {
        title: "Renderize o MP4 final",
        body: "<p>O render passa o vídeo quadro a quadro num navegador headless e junta tudo com FFmpeg: o mesmo projeto sempre gera o mesmo resultado (render determinístico).</p>",
        code: "npx hyperframes render --output reels-final.mp4",
        codeLabel: "Terminal",
        tip: "Assista no celular, em tela cheia, antes de postar."
      }
    ],
    library: {
      title: "Os 17 efeitos em uma olhada",
      description: "Nomes mantidos em inglês, como no material original. \"Só código\" roda direto; \"Recorte\" pede o pessoa.webm do passo 4.",
      items: [
        { name: "Orbit", badge: "Recorte", description: "Ícones giram numa elipse em volta de você, passando por trás e pela frente do corpo.", link: "https://hyperframes.heygen.com/catalog/components/locked-nucleus-orbit" },
        { name: "Couch Wall", badge: "Recorte", description: "O fundo vira a parede de uma sala e quadros com moldura vão sendo pendurados.", link: "https://hyperframes.heygen.com/guides/remove-background" },
        { name: "UI World", badge: "Só código", description: "O vídeo encolhe para dentro de uma janela de chat de IA com o pedido sendo digitado.", link: "https://hyperframes.heygen.com/catalog/blocks/claude-exchange" },
        { name: "Frame Break", badge: "Recorte", description: "Você está num card e, na palavra forte, o corpo cresce e \"quebra\" a borda.", link: "https://hyperframes.heygen.com/guides/remove-background" },
        { name: "Digital Zoom", badge: "Só código", description: "Visor de câmera com REC e punch-ins em degraus (1.0x → 1.6x → 2.3x).", link: "https://hyperframes.heygen.com/catalog/blocks/camcorder-hud" },
        { name: "Phone Mock-up", badge: "Só código", description: "O vídeo toca dentro de um celular 3D com interface do Reels e corações subindo.", link: "https://hyperframes.heygen.com/catalog/components/device-frame-stage" },
        { name: "Checklist", badge: "Só código", description: "Card de vidro fosco com tarefas marcadas e riscadas, contador e barra de progresso.", link: "https://hyperframes.heygen.com/catalog/components/marker-checklist-card" },
        { name: "Headline Wall", badge: "Recorte", description: "Recortes de jornal presos com tachinha aparecem na parede atrás de você.", link: "https://hyperframes.heygen.com/guides/remove-background" },
        { name: "Zoom Through Cut", badge: "Só código", description: "Mergulho com blur, palavra gigante atravessando e a cena seguinte já em movimento.", link: "https://hyperframes.heygen.com/catalog/components/zoom-through-transition" },
        { name: "Chart Grow", badge: "Só código", description: "Card de métricas com número contando, linha desenhando e barras crescendo.", link: "https://hyperframes.heygen.com/catalog/blocks/data-chart" },
        { name: "Pull Back Reveal", badge: "Só código", description: "A câmera recua e revela que o vídeo está dentro de um editor com timeline.", link: "https://hyperframes.heygen.com/catalog/components/pull-back-reveal" },
        { name: "Green Screen", badge: "Recorte", description: "Fundo chroma verde trocado por outro cenário numa varrida diagonal.", link: "https://hyperframes.heygen.com/guides/remove-background" },
        { name: "Paper Cut", badge: "Recorte", description: "Você vira um recorte de papel com borda de adesivo sobre papel kraft, animado em twos.", link: "https://hyperframes.heygen.com/catalog/blocks/freeze-frame-dressing" },
        { name: "Doodle Boil", badge: "Recorte", description: "Rabiscos à mão em volta de você, com o traço \"fervendo\" como animação tradicional.", link: "https://hyperframes.heygen.com/catalog/components/hw-boil" },
        { name: "Vertigo", badge: "Recorte", description: "Dolly zoom à la Hitchcock: você fica parado enquanto o corredor atrás estica.", link: "https://hyperframes.heygen.com/catalog/blocks/camera-dolly-zoom" },
        { name: "Cover Story", badge: "Recorte", description: "Capa de revista com o título gigante atrás da sua cabeça.", link: "https://hyperframes.heygen.com/guides/remove-background" },
        { name: "Glass Type", badge: "Recorte", description: "Palavra gigante em vidro fosco atrás de você sobre gradiente com mancha de luz.", link: "https://hyperframes.heygen.com/catalog/blocks/glass-hero" }
      ]
    },
    prompts: [
      {
        title: "Prompt-mestre (cole antes de qualquer efeito)",
        description: "Define projeto, público, identidade visual e as regras de animação que valem para todos os efeitos.",
        text: `Vou te pedir efeitos de vídeo, um de cada vez. Guarde este contexto e siga em todos os pedidos:

PROJETO: HyperFrames nesta pasta. Vídeo bruto: [bruto.mp4], 1080x1920, 30 fps. Recorte em pessoa.webm e placa de fundo em fundo.webm (se não existirem, rode: npx hyperframes remove-background [bruto.mp4] -o pessoa.webm --background-output fundo.webm).
PÚBLICO: [ex.: motion designers iniciantes], assistindo no Reels, muitas vezes sem som.
IDENTIDADE: cores [fundo, texto e destaque em hex], fonte [nome], logo [arquivo, se houver].

REGRAS DE TODO EFEITO:
1. Um efeito por momento: começa na palavra que ilustra e termina antes do próximo.
2. Nada linear: entradas em ease-out, saídas em ease-in. Nada muda em 1 quadro só.
3. Nenhum texto no quinto inferior nem na faixa direita (legenda e botões do Instagram).
4. Números, manchetes, logos e nomes de cliente: só os que eu passar.
5. Contadores e barras derivam do tempo da timeline, para ficarem certos em qualquer quadro do render.
6. Antes de renderizar, mostre 2 quadros parados do momento principal e espere meu ok.

Responda apenas "Entendido" e aguarde o primeiro efeito.`
      },
      {
        title: "Escolher os efeitos pela transcrição",
        description: "Deixe o Claude decidir onde cada efeito entra, a partir do seu roteiro com tempos.",
        text: `Abaixo está a transcrição do meu vídeo com o tempo de cada frase. Escolha de 2 a 4 efeitos desta lista, no máximo 1 por momento:
orbit, couch wall, UI world, frame break, digital zoom, phone mock-up, checklist, headline wall, zoom through cut, chart grow, pull back reveal, green screen, paper cut, doodle boil, vertigo, cover story, glass type.

Para cada efeito escolhido, devolva:
1. Segundo e palavra exata de início e fim.
2. Por que combina com a frase (1 linha).
3. O que preciso te mandar (número, logo, imagem, manchete).
4. Se pede recorte ou sai só de código.

Regras: o gancho (0-3 s) recebe o efeito mais forte; número na fala pede chart grow ou digital zoom; passo a passo pede checklist; mínimo de 3 s de fala limpa entre efeitos.

TRANSCRIÇÃO:
[cole aqui, com os tempos]`
      },
      {
        title: "Efeito Checklist (testado pelo autor original)",
        description: "Exemplo de prompt de efeito: repare como tudo é descrito em quadros, opacidades e easings.",
        text: `No meu projeto HyperFrames, aplique o efeito CHECKLIST no [bruto.mp4] de [x] a [y] segundos.
1. No terço superior, um card de vidro fosco escuro: preto 55% de opacidade, blur de 16 px no fundo, cantos de 20 px, 80% da largura.
2. No topo do card, em caixa alta pequena, [TUDO O QUE VOCÊ PRECISA FAZER] e um contador [0 de 3] à direita, tudo numa linha só.
3. Três itens de uma linha: [Grave o vídeo], [Escolha o efeito], [Mande renderizar]. Cada um ganha um check verde desenhado em 8 quadros, o texto é riscado da esquerda para a direita e fica mais apagado.
4. Os itens são marcados nas palavras [palavra 1], [palavra 2] e [palavra 3]; contador e barra verde andam juntos.
5. O card entra descendo 40 px com blur que some em 10 quadros, e sai do mesmo jeito.
Contador e barra vêm do tempo da timeline.`
      },
      {
        title: "Revisão de editor sênior antes do render",
        description: "Um checklist automático para cortar excesso de efeito e erros de safe area.",
        text: `Revise meu vídeo editado antes do render como um editor sênior que odeia excesso de efeito. Gere quadros parados a cada 0,5 s e confira:
1. Cada efeito começa na palavra que ilustra? Diga o atraso em quadros.
2. Há 2 efeitos a menos de 3 s um do outro? Diga qual sai.
3. Algum texto cai no quinto inferior ou na faixa direita do Reels?
4. Apareceu número, manchete ou logo que eu não passei?
5. O recorte comeu cabelo, dedo ou objeto em algum quadro?
6. Algum texto fica menos de 1 s parado, rápido demais para ler?
Devolva uma lista com o que mudar, o quadro e o porquê. Só corrija depois do meu ok.`
      },
      {
        title: "Levar o efeito para o Remotion",
        description: "Para quem prefere React: adapta qualquer prompt de efeito.",
        text: `Faça este efeito em Remotion, não em HyperFrames. O projeto Remotion está nesta pasta, com as skills do Remotion instaladas.
1. Composição 1080x1920, 30 fps, com [bruto.mp4] em OffthreadVideo.
2. Se o efeito coloca algo atrás de mim, use o recorte transparente [pessoa.webm] em camada separada por cima.
3. Toda animação sai de useCurrentFrame com interpolate e spring, nada baseado em relógio.
4. Aplique o efeito: [cole o prompt do efeito trocando "No meu projeto HyperFrames" por "No meu projeto Remotion"].
5. Abra o Remotion Studio e me mostre o quadro principal antes de renderizar.`
      }
    ],
    checklist: [
      "Cada efeito começa na palavra que ele ilustra",
      "No máximo 4 efeitos e 3 s de fala limpa entre eles",
      "Nenhum texto no quinto inferior nem na faixa direita do Reels",
      "Números, manchetes e logos são reais, nada inventado pela IA",
      "Recorte conferido no snapshot (cabelo, dedos, objetos)",
      "Quadro parado de cada efeito aprovado antes do render",
      "MP4 em 1080×1920 assistido no celular antes de postar"
    ],
    tags: ["HyperFrames", "Claude Code", "Skills", "GSAP", "Remotion", "Reels", "Motion em Código"]
  }
];
