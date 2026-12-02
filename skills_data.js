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
    id: "sk-1796240000000",
    slug: "pipeline-edicao-claude-7-repositorios-open-source",
    title: "Pipeline de Edição com Claude Code: Os 7 Repositórios Open Source que Substituem Cortes, Recortes e Legendas",
    summary: "Monte uma linha de montagem completa no terminal: corte silêncios, limpe a voz, gere JSON com tempo exato por palavra, rastreie o rosto, recorte o fundo e renderize cenas em código com Remotion e OpenMontage.",
    category: "Claude Code & Skills",
    difficulty: "Intermediário",
    duration: "35 min",
    date: "2 de dezembro de 2026",
    icon: "⚙️",
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    coverImage: "assets/capa-pipeline-edicao-claude-code.webp",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "Instagram",
      creator: "Eduardo Cavalcanti",
      handle: "@eduardocavalcanti",
      postUrl: "https://www.instagram.com/p/DgV21-Ejqo3/?img_index=9&hvrq=bzRxczY2YnowYzIz",
      materialUrl: "https://docs.google.com/document/d/1waksbk7fQcgVWYTyHAn9mgEsX0sTrnbTWL4TeK6HIws"
    },
    requirements: [
      "uv (gerenciador Python rápido para uvx / uv run)",
      "Node.js 22+ e FFmpeg instalados",
      "Claude Code no terminal (opcional, para orquestrar por prompt)",
      "Um vídeo bruto de teste (take.mp4)"
    ],
    tools: [
      {
        name: "auto-editor",
        type: "Repositório",
        url: "https://github.com/WyattBlue/auto-editor",
        description: "Corta silêncios e pausas mortas do take bruto em segundos com um único comando.",
        price: "Grátis",
        license: "Unlicense"
      },
      {
        name: "Demucs",
        type: "Repositório",
        url: "https://github.com/adefossez/demucs",
        description: "Separa a trilha de voz da música e do ruído de fundo (modelo htdemucs).",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Whisper.cpp",
        type: "Repositório",
        url: "https://github.com/ggml-org/whisper.cpp",
        description: "Transcreve o áudio offline e gera JSON com timestamp exato de cada palavra.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "MediaPipe",
        type: "Repositório",
        url: "https://github.com/google-ai-edge/mediapipe",
        description: "Rastreia 478 pontos do rosto, mãos e pose quadro a quadro para ancorar zooms e efeitos.",
        price: "Grátis",
        license: "Apache-2.0"
      },
      {
        name: "rembg",
        type: "Repositório",
        url: "https://github.com/danielgatis/rembg",
        description: "Remove o fundo de frames e imagens no terminal para compor elementos atrás da pessoa.",
        price: "Grátis",
        license: "MIT (código)"
      },
      {
        name: "Remotion",
        type: "Repositório",
        url: "https://github.com/remotion-dev/remotion",
        description: "Renderiza componentes React (legendas, cards, gráficos) direto em MP4 determinístico.",
        price: "Grátis até 3 pessoas",
        license: "Remotion License"
      },
      {
        name: "OpenMontage",
        type: "Repositório",
        url: "https://github.com/OpenMontageInc/OpenMontage",
        description: "Orquestrador com 12 linhas de produção e +100 ferramentas para agentes montarem vídeos.",
        price: "Grátis",
        license: "AGPL-3.0"
      }
    ],
    intro: `
      <p>O Claude não assiste a um vídeo como um editor humano: ele <strong>lê dados estruturados</strong> (áudio isolado, JSON com o milissegundo de cada palavra, coordenadas de rosto) e <strong>escreve código</strong> para renderizar o MP4 final.</p>
      <p>Organizando estes <strong>7 repositórios open source</strong> na ordem certa de produção — da decupagem bruta até a orquestração — você monta uma linha de montagem completa no terminal sem abrir um editor tradicional.</p>
    `,
    steps: [
      {
        title: "Etapa 1 · Decupagem automática com auto-editor (A Faca)",
        body: "<p>Antes de transcrever ou animar, corte todas as pausas mortas do vídeo bruto. Em testes reais, um take de <code>78,5 s</code> caiu para <code>43,6 s</code> em menos de 2 segundos mantendo todas as palavras faladas.</p>",
        code: "uvx auto-editor take.mp4 --margin 0.2s",
        codeLabel: "Terminal",
        tip: "Ele corta silêncio, não erro de gravação: se você repetiu uma frase, as duas continuam no vídeo até a etapa da transcrição."
      },
      {
        title: "Etapa 2 · Limpeza de voz e ruído com Demucs (O Filtro)",
        body: "<p>Separe a trilha vocal da música e do ruído ambiente usando o modelo <code>htdemucs</code>. Entregar a voz isolada melhora muito a precisão da transcrição.</p>",
        code: "demucs -d cpu --two-stems=vocals -n htdemucs clip.wav",
        codeLabel: "Terminal",
        tip: "No Mac, force -d cpu para evitar falhas de GPU. Use sempre o repo ativo (adefossez/demucs), pois o antigo da Meta foi arquivado."
      },
      {
        title: "Etapa 3 · Timestamps por palavra com Whisper.cpp (O Ouvido)",
        body: "<p>Transcreve sua fala offline e exporta um JSON com o tempo exato de início e fim <strong>de cada palavra</strong> (<code>-ml 1 -oj</code>). É esse arquivo que permite ao Claude saber o instante certo de cortar ou disparar um efeito.</p>",
        code: "brew install whisper-cpp\nwhisper-cli -m ggml-small-q5_1.bin -f clip.wav -l pt -ml 1 -oj",
        codeLabel: "Terminal",
        tip: "Baixe o modelo ggml-small-q5_1.bin à parte antes de rodar e troque clip.wav pelo seu áudio."
      },
      {
        title: "Etapa 4 · Rastreamento de rosto e mãos com MediaPipe (O Olho)",
        body: "<p>Mapeia até <strong>478 pontos faciais</strong> (FaceMesh), além de mãos e corpo quadro a quadro. Ideal para ancorar punch-in/zoom no centro do rosto ou prender elementos à cabeça.</p>",
        code: "uv run --with mediapipe==0.10.21 --with 'opencv-python-headless<4.11' python mp_test.py",
        codeLabel: "Terminal",
        tip: "No Mac, fixe a versão 0.10.21 (a 1.0 trava). Peça para o Claude gerar o script mp_test.py salvando as coordenadas em JSON."
      },
      {
        title: "Etapa 5 · Recorte de fundo com rembg (A Tesoura)",
        body: "<p>Tira o fundo de frames ou imagens em um comando para você colocar tipografia, cards ou cenários atrás da pessoa.</p>",
        code: "uv run --with 'rembg[cpu,cli]' rembg i frame.png frame_sem_fundo.png",
        codeLabel: "Terminal",
        tip: "Na 1ª execução baixa ~1 GB de modelo. Atenção à licença: o modelo padrão (BRIA RMBG 2.0) exige contrato pago para uso comercial; para uso livre, teste trocar por -m u2net e confira a licença."
      },
      {
        title: "Etapa 6 · Animação e render em React com Remotion (A Mão)",
        body: "<p>Onde o código vira vídeo: o Claude escreve componentes React (legendas palavra por palavra, cards de métricas, lower thirds) sincronizados com o JSON do Whisper e o Remotion compila o MP4.</p>",
        code: "git clone https://github.com/remotion-dev/template-helloworld\ncd template-helloworld && npm i\nnpx remotion render HelloWorld",
        codeLabel: "Terminal",
        tip: "Gratuito para pessoa física e empresas de até 3 pessoas; acima disso pede licença comercial."
      },
      {
        title: "Etapa 7 · Orquestração completa com OpenMontage (O Estúdio)",
        body: "<p>Reúne 12 linhas de produção e mais de 100 ferramentas integradas ao Remotion para que um agente de IA monte vídeos completos a partir de um roteiro ou briefing.</p>",
        code: "git clone https://github.com/OpenMontageInc/OpenMontage\ncd OpenMontage/remotion-composer && npm install && cd ..\npython3 render_demo.py world-in-numbers",
        codeLabel: "Terminal",
        tip: "Licença AGPL-3.0: se você modificar e vender como serviço SaaS, precisa abrir o código. Pipelines de vídeo generativo pedem chave de provedor pago."
      }
    ],
    prompts: [
      {
        title: "Rodar o pipeline completo no seu vídeo bruto",
        description: "Cola no Claude Code dentro da pasta do vídeo para ele executar as etapas na ordem.",
        text: `Tenho um vídeo bruto chamado [take.mp4] nesta pasta. Quero rodar um pipeline de edição automatizada em etapas:
1. Remova silêncios com: uvx auto-editor take.mp4 --margin 0.2s
2. Extraia o áudio em WAV e isole a voz com Demucs (htdemucs, --two-stems=vocals).
3. Gere a transcrição com timestamps por palavra em JSON usando whisper-cli (-l pt -ml 1 -oj).
4. Leia o JSON gerado, liste os trechos com frase repetida ou erro de fala e me pergunte quais cortes aprovo antes de renderizar.`
      },
      {
        title: "Gerar legenda dinâmica no Remotion a partir do JSON do Whisper",
        description: "Transforma o arquivo de palavras com timestamp em legenda animada palavra por palavra.",
        text: `No meu projeto Remotion nesta pasta, leia o arquivo [clip.wav.json] gerado pelo Whisper.cpp com timestamps por palavra.
Crie um componente de legenda vertical (1080x1920, 30 fps) que:
1. Exiba até 3 palavras por bloco no terço médio (longe do quinto inferior do Reels).
2. Destaque a palavra ativa no frame exato usando interpolate/spring (sem CSS transition).
3. Renderize um preview do trecho de 0 a 10 segundos antes do render final.`
      },
      {
        title: "Gerar o script FaceMesh (mp_test.py) com MediaPipe",
        description: "Cria o extrator de coordenadas do rosto para guiar zoom ou elementos que seguem a cabeça.",
        text: `Crie o script mp_test.py usando mediapipe==0.10.21 (FaceMesh) e opencv-python-headless para ler [take_limpo.mp4] quadro a quadro e salvar em face_track.json a posição normalizada (x, y) do centro do rosto e do topo da cabeça em cada frame.`
      }
    ],
    checklist: [
      "Silêncios cortados no take bruto com auto-editor",
      "Voz separada com Demucs e JSON por palavra gerado no Whisper.cpp",
      "Versão do MediaPipe fixada em 0.10.21 se estiver no Mac",
      "Licenças conferidas (rembg/BRIA, Remotion, OpenMontage AGPL-3.0) antes de uso comercial",
      "MP4 final assistido no celular em tela cheia"
    ],
    tags: ["Claude Code", "Open Source", "Whisper.cpp", "Remotion", "MediaPipe", "auto-editor", "Demucs", "rembg", "OpenMontage"]
  },
  {
    id: "sk-1796238000000",
    slug: "craft-anything-claude-code-analise-e-guia",
    title: "Craft Anything + Claude Code: O Que Ele Realmente Recria, Como Usar no Modo Clean Room e a Regra Atualizada da Anthropic",
    summary: "Entenda o que é fato e o que é exagero no Craft Anything (45,9k estrelas no GitHub): instale o app gratuito em Rust, conecte ao seu Claude Code para estudar layouts e criar suas próprias ferramentas e saiba como a regra de jogos (v2.1.317) funciona hoje.",
    category: "Claude Code & Skills",
    difficulty: "Iniciante",
    duration: "25 min",
    date: "2 de dezembro de 2026",
    icon: "🐦‍⬛",
    accent: "from-sky-500 via-blue-600 to-indigo-700",
    coverImage: "assets/capa-craft-anything-claude-code.webp",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "YouTube",
      creator: "VOXIA com Pracy",
      handle: "@voxIAP",
      postUrl: "https://youtube.com/shorts/dgIbXhdAys4",
      materialUrl: "https://youtu.be/OFh2G_N-7hw"
    },
    requirements: [
      "Claude Code instalado e autenticado na sua conta (claude auth login, a partir do plano Claude Pro — o Craft Anything não inclui créditos de IA)",
      "Windows, macOS ou Linux (instaladores oficiais prontos e assinados — não precisa compilar em Rust)",
      "Opcional (só se quiser compilar do código-fonte): Rust 1.97+ (rustup update)",
      "Opcional (só para Modo Deep em programas nativos): Ghidra instalado localmente"
    ],
    tools: [
      {
        name: "Craft Anything",
        type: "Repositório",
        url: "https://github.com/storytold/craft-anything",
        description: "Motor open-source em Rust (v0.6.1, early alpha) com app desktop, CLI e servidor MCP de 320 ferramentas para estudar sites, apps e jogos e refinar recriações com o Claude Code.",
        price: "Grátis (usa sua conta do Claude Code)",
        license: "MIT / Apache-2.0"
      },
      {
        name: "ArtCraft Launcher & Instaladores",
        type: "Plataforma",
        url: "https://getartcraft.com/apps/craft-anything",
        description: "Página oficial com instaladores prontos (Windows .msi/portable, macOS .dmg universal notarizado, Linux AppImage/DEB/RPM) e acesso à família criativa open-source ArtCraft (EffectCraft, FilmCraft e PhotoCraft).",
        price: "Grátis",
        license: "MIT / Apache-2.0"
      },
      {
        name: "Claude Code",
        type: "Ferramenta",
        url: "https://code.claude.com",
        description: "Agente de código da Anthropic usado como motor de construção pelo Craft Anything. Atualizado na v2.1.317 com a regra ajustada sobre referências de jogos.",
        price: "A partir de US$ 20/mês (Claude Pro)",
        license: "Proprietário"
      },
      {
        name: "REA — Reverse Engineer Anything",
        type: "Repositório",
        url: "https://github.com/morluto/rea",
        description: "Alternativa focada em engenharia reversa profunda via MCP para binários, Electron e tráfego de rede (não confundir com o Craft Anything).",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Replica Skill",
        type: "Skill",
        url: "https://github.com/Jakeschincariol/replica-skill",
        description: "Pacote complementar de 11 skills para Claude Code que mapeia fluxos de apps, lê avaliações reais de usuários e gera um produto original com marca própria.",
        price: "Grátis",
        license: "MIT"
      }
    ],
    intro: "<p>Vídeos virais chamam o <strong>Craft Anything</strong> (<code>storytold/craft-anything</code>) de <em>\"a máquina que clona qualquer app, site ou jogo de graça\"</em>. Na prática, ele é algo mais interessante — e mais pé no chão: um app gratuito feito em Rust que <strong>inspeciona um alvo com ferramentas reais</strong>, pede para o <strong>seu Claude Code</strong> construir uma versão nova e depois <strong>compara o resultado visualmente em 3 larguras de tela</strong>, listando o que ainda não bate até refinar.</p><p><strong>O que você precisa saber antes de usar (atualizado):</strong><br>• <strong>Early Alpha real:</strong> o placar de semelhança (<em>likeness score</em>) mede visual e layout — ele não garante que login, pagamento ou banco de dados estejam prontos; e a verificação de comportamento de apps e jogos ainda é parcial.<br>• <strong>Regra do Claude Code para jogos (<code>tengu_heron_brook</code>):</strong> no fim de outubro de 2026, a Anthropic adicionou 2 frases ao Claude Code proibindo recriar um jogo específico existente (mesmo trocando o nome). Em <strong>05/11/2026 (v2.1.317)</strong>, a empresa flexibilizou o texto: <strong>citar um jogo como referência de gênero ou mecânica voltou a funcionar</strong> para criar projetos originais, enquanto cópias diretas continuam recusadas.<br>• <strong>Clean Room não é escudo jurídico nem antivírus:</strong> o modo padrão só impede a ferramenta de ler o código interno do alvo. Use sempre para estudar referências, migrar seus próprios sites ou criar ferramentas originais com identidade própria.</p>",
    steps: [
      {
        title: "Entenda a estrutura de pastas que o Craft Anything cria",
        body: "<p>Antes de rodar o primeiro projeto, vale saber onde tudo fica salvo para você nunca se perder. Por padrão, o app salva cada projeto em <code>Documents/Craft Anything/&lt;nome-do-projeto&gt;/</code> (alterável em <em>Settings → General</em>), separando evidências, código gerado e comparações visuais.</p>",
        code: "Documents/Craft Anything/meu-projeto/\n├── craft.json          # Pedido original, alvo, status e histórico\n├── capture/            # Prints e medições capturadas do alvo (layout, cores, fontes)\n├── app/                # O projeto novo que o Claude Code construiu para você\n├── checks/             # Comparações lado a lado e nota de semelhança de cada rodada\n├── investigation.cany/ # Registro técnico de evidências (o que foi visto vs. inferido)\n└── inbox/              # Perguntas abertas esperando sua aprovação",
        codeLabel: "Estrutura de Pastas",
        tip: "Você também pode apontar para uma pasta sua já existente (Choose a folder…) e escolher se quer editar seu site/projeto atual no lugar ou usar os arquivos como material de partida."
      },
      {
        title: "Instale o Craft Anything sem compilar nada e valide o Claude Code",
        body: "<p>Baixe o instalador oficial pronto no site da <strong>ArtCraft</strong> (<code>getartcraft.com/apps/craft-anything</code>) ou na aba <strong>Releases</strong> do GitHub (<code>v0.6.1</code>): <strong>.msi</strong> ou <strong>.zip</strong> portátil no Windows, <strong>.dmg</strong> universal notarizado no macOS (já traz a CLI dentro) ou <strong>.AppImage / .deb / .rpm</strong> no Linux (evite o Flatpak ao estudar sites, pois o sandbox bloqueia abrir o navegador).</p><p>Depois, confirme no terminal se o seu <strong>Claude Code</strong> está logado e se o diagnóstico está verde:</p>",
        code: "# 1. Confirmar se o Claude Code está autenticado na sua conta\nclaude auth status\n\n# Se não estiver logado, autentique com:\nclaude auth login\n\n# 2. Diagnóstico do Craft Anything (se estiver usando a CLI)\ncraft-anything-cli doctor",
        codeLabel: "Terminal",
        tip: "O Craft Anything nunca lê nem armazena sua senha ou token da Anthropic — ele apenas executa o binário claude original instalado na sua máquina no modo headless (claude -p)."
      },
      {
        title: "Rode seu primeiro projeto no Modo Simples + Clean Room",
        body: "<p>Abra o <strong>Craft Anything</strong> e mantenha duas configurações seguras no início: interface em <strong>Simple</strong> (mostra as 4 etapas <strong>Study → Build → Check → Ready</strong> com perguntas em linguagem humana) e modo <strong>Clean Room</strong> ativado (lê apenas o que um visitante vê na tela — prints, layout, espaçamento, cores e fontes — sem abrir código interno).</p><p>Escolha <strong>Website</strong>, <strong>App</strong> ou <strong>Game</strong>, informe o alvo (ex.: a URL do seu próprio site antigo ou um protótipo de referência), descreva o que quer construir com sua própria marca e conteúdo e clique em <strong>Start</strong>.</p>",
        code: "# Equivalente pelo terminal (CLI), caso prefira sem interface gráfica:\ncraft-anything-cli rebuild https://seu-site-antigo.com \"Recrie este portfólio com layout moderno, minhas cores e textos em português\"\n\n# Ou criar uma ferramenta do zero sem alvo externo (1 rodada):\ncraft-anything-cli rebuild - \"Uma calculadora web de orçamento e prazo para projetos de motion design\" --rounds 1",
        codeLabel: "Terminal (CLI Opcional)",
        tip: "Atenção nas aprovações: quando o agente pedir permissão para rodar npm install ou cargo, revise antes de clicar em 'always allow', pois instalar pacotes executa scripts no seu computador."
      },
      {
        title: "Revise o Check visual e refine sem cair em bloqueios",
        body: "<p>Ao terminar a construção, o Craft Anything entra na fase <strong>Check</strong>: ele compara telas (em sites, testa em 3 larguras), mostra os prints lado a lado e lista o que ainda difere.</p><p><strong>Teste os botões na mão:</strong> não confie só na nota de semelhança (<em>likeness score</em>) — clique nos menus, formulários e estados responsivos. Se for criar um jogo ou protótipo interativo, cite referências apenas como <strong>gênero e mecânica</strong> (regra v2.1.317 do Claude Code) e defina regras, tema visual e nome originais.</p>",
        code: "# Continuar um projeto já criado aplicando uma mudança específica:\ncraft-anything-cli rebuild https://seu-site-antigo.com \"Troque a paleta para tema escuro e adicione uma galeria de reels em 9:16\" --continue-in \"Documents/Craft Anything/meu-projeto\"\n\n# Conectar as 320 ferramentas do Craft Anything diretamente como MCP no Claude Code:\ncraft-anything-cli setup",
        codeLabel: "Terminal",
        tip: "Só ative o Modo Deep (que abre código-fonte, arquivos internos e integra com Ghidra) para auditar projetos seus, softwares open-source ou arquivos que você tem autorização explícita para analisar."
      }
    ],
    library: {
      title: "Raio-X Técnico: Fatos, Limites e Regras Atualizadas",
      description: "Resumo verificado diretamente no repositório storytold/craft-anything (v0.6.1) e nas mudanças do Claude Code (v2.1.317).",
      items: [
        {
          name: "Modo Clean Room vs. Deep",
          badge: "Privacidade",
          description: "Clean Room analisa só o que aparece na tela (prints, layout, tipografia). Deep lê código/binários/JS e usa Ghidra. Nenhum dos dois substitui licença ou autorização legal.",
          link: "https://github.com/storytold/craft-anything#clean-room-or-deep"
        },
        {
          name: "Regra do Claude Code para Jogos (v2.1.317)",
          badge: "Atualizado",
          description: "A regra tengu_heron_brook (27/10) impedia recriar jogos existentes e gerou falsos positivos. Na v2.1.317 (05/11), a Anthropic liberou citar títulos como referência de gênero/mecânica, mantendo proibida a cópia direta.",
          link: "https://code.claude.com/docs/en/best-practices"
        },
        {
          name: "O Que Funciona Hoje (Early Alpha)",
          badge: "Status v0.6.1",
          description: "App desktop, CLI, MCP (320 tools), ciclo Study→Build→Check→Ready com Claude Code e checks de sites em 3 larguras já funcionam. Outros agentes (Codex, Copilot, Grok) e checks comportamentais de apps/jogos ainda são parciais.",
          link: "https://github.com/storytold/craft-anything/blob/main/docs/STATUS.md"
        },
        {
          name: "Bônus para Criadores: Família ArtCraft",
          badge: "Ecossistema",
          description: "A mesma equipe open-source desenvolve em Rust o EffectCraft (motion/VFX), FilmCraft (edição de vídeo), PhotoCraft, VectorCraft e AniCraft — todos gratuitos no mesmo launcher.",
          link: "https://getartcraft.com/apps"
        }
      ]
    },
    prompts: [
      {
        title: "1. Migrar ou repaginar seu próprio portfólio/site de motion",
        description: "Usa o modo Clean Room para modernizar um site seu sem perder a estrutura das seções.",
        text: "Estude o layout, o espaçamento e a hierarquia visual deste site em 3 larguras de tela (desktop, tablet e mobile). Construa uma versão nova e limpa em HTML/Tailwind com a minha identidade visual (fundo #0B0B10, destaque #6366F1, fonte Inter), trocando todos os textos, imagens e marcas por placeholders editáveis para o meu portfólio de motion design. Depois valide o alinhamento no Check."
      },
      {
        title: "2. Criar uma microferramenta interna para seu fluxo de vídeo",
        description: "Cria um app web utilitário do zero (sem clonar marca de terceiros) usando o fluxo guiado do Craft Anything.",
        text: "Crie uma aplicação web local simples para editores de vídeo e motion designers calcularem orçamento de Reels e vídeos institucionais: entrada de duração em segundos, nível de complexidade (básico, intermediário, 3D/VFX), número de revisões incluídas e prazo urgente. Gere um resumo copiável para mandar no WhatsApp do cliente e exportação em PDF limpo."
      },
      {
        title: "3. Criar um mini-jogo ou interativo original sem cair no bloqueio da regra v2.1.317",
        description: "Segue a diretriz atualizada da Anthropic: usa gênero/mecânica como referência, com arte, regras e identidade 100% originais.",
        text: "Quero criar um mini-jogo web 100% original inspirado nas mecânicas clássicas de jogos de ritmo e quebra-cabeça de tempo (usando esse gênero apenas como referência de gameplay, sem copiar nenhum jogo existente). Tema original: um editor sincronizando cortes na batida da trilha sonora. Defina regras próprias, placar de precisão por frame, visuais geométricos autorais e modo de teste automático."
      }
    ],
    checklist: [
      "Claude Code autenticado na sua conta (claude auth status OK) e atualizado para a versão 2.1.317 ou superior",
      "Craft Anything instalado pelo instalador oficial assinado (v0.6.1+) e validado com craft-anything-cli doctor",
      "Modo Clean Room mantido ativo por padrão; Modo Deep usado apenas em arquivos seus ou autorizados",
      "Permissões de instalação (npm/cargo) revisadas manualmente antes de liberar \"always allow\"",
      "Resultado testado clicando em botões e fluxos reais (não apenas pela nota visual do Check)",
      "Marca, textos, imagens e domínio 100% originais antes de publicar ou comercializar qualquer projeto"
    ],
    tags: ["Craft Anything", "Claude Code", "Engenharia Reversa", "Clean Room", "MCP", "ArtCraft", "Open Source", "Vibe Coding"]
  },
  {
    id: "sk-1796086800000",
    slug: "remotion-estilo-vox-motion-editorial-sem-ia-video",
    title: "Remotion no Estilo Vox (Sem IA de Vídeo): Guia Completo de Motion Editorial em Código",
    summary: "Monte um fluxo completo para criar vídeos editoriais estilo Vox, Johnny Harris e Cleo Abram usando Remotion + Claude Code — sem geradores de vídeo por IA. Instale as skills certas, trate recortes 2.5D, texturas e SVGs, crie seu DESIGN_SYSTEM.md e sincronize cenas e SFX pelo áudio com timeline.json.",
    category: "Animação em Código",
    difficulty: "Intermediário",
    duration: "60 min",
    date: "30 de novembro de 2026",
    icon: "🗞️",
    accent: "from-amber-400 via-yellow-500 to-orange-600",
    coverImage: "assets/capa-remotion-estilo-vox.webp",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "",
      creator: "",
      handle: "",
      postUrl: "",
      materialUrl: ""
    },
    requirements: [
      "Node.js 18+ (recomendado 20/22+) e FFmpeg instalados no computador",
      "Claude Code (ou Claude Desktop aba Code, Cursor ou Codex) para montar e revisar cenas com skills",
      "OpenAI Whisper (ou transcritor com timestamps por palavra) para criar a régua de tempo do vídeo",
      "Editor de imagem e vetor (Photoshop, Photopea gratuito ou Figma/Illustrator) para recortes PNG e SVGs limpos",
      "Locução fechada (gravada ou TTS final) e 4 a 6 efeitos sonoros curtos (papel, whoosh, tick e pop)"
    ],
    tools: [
      {
        name: "Remotion",
        type: "Ferramenta",
        url: "https://github.com/remotion-dev/remotion",
        description: "Motor programático que transforma React, HTML, CSS e SVG em vídeo MP4 quadro a quadro, com preview em tempo real no Remotion Studio.",
        price: "Grátis até 3 pessoas (uso comercial incluso); empresas maiores a partir de US$ 25/mês por assento",
        license: "Remotion License"
      },
      {
        name: "Remotion Agent Skills & Claude Code Plugin",
        type: "Skill",
        url: "https://www.remotion.dev/docs/agents/claude-code-plugin",
        description: "Plugin e skills oficiais da Remotion (remotion-dev/skills): /remotion-best-practices, /remotion-create, /remotion-maps, /remotion-captions, /remotion-studio e /remotion-render.",
        price: "Grátis",
        license: "Oficial (Remotion)"
      },
      {
        name: "Claude Remotion Skill (haidrrrry)",
        type: "Skill",
        url: "https://github.com/haidrrrry/claude-remotion-skill",
        description: "10 regras inegociáveis de motion design (springs, stagger, grain/vignette, Ken Burns), 17 padrões prontos e loop obrigatório de render → inspeção de frames → correção.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Motion Skills (iart.ai)",
        type: "Skill",
        url: "https://github.com/iart-ai/motion-skills",
        description: "56 skills em 19 pacotes modulares. Para o estilo Vox: map-animation-skills, data-animation-skills, explainer-video-skills e kinetic-typography-skills.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Remotion Templates (RVE)",
        type: "Biblioteca",
        url: "https://github.com/reactvideoeditor/remotion-templates",
        description: "81 componentes React prontos usando apenas hooks nativos do Remotion (gráficos de barras/linhas/rosca, stat counters, text highlight, noise grain e transições).",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "OpenAI Whisper",
        type: "Ferramenta",
        url: "https://github.com/openai/whisper",
        description: "Transcreve sua locução localmente com o tempo exato de cada palavra para alimentar o arquivo timeline.json das cenas.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Tópico remotion-skill no GitHub",
        type: "Documentação",
        url: "https://github.com/topics/remotion-skill",
        description: "Diretório vivo no GitHub para garimpar skills extras de legendas, TTS local e automações (inspecione o código se quiser evitar chamadas a IA de vídeo).",
        price: "Grátis",
        license: "Variada"
      }
    ],
    intro: "<p>Geradores de vídeo por IA até impressionam em cenas soltas, mas sofrem no estilo editorial: números \"derretem\", fontes perdem nitidez e você não consegue corrigir um gráfico sem regenerar tudo. Com o <strong>Remotion</strong> (vídeos feitos em React, HTML, CSS e SVG), o controle é <strong>100% determinístico</strong>: cada fonte, número, mapa e recorte fica nítido e editável quadro a quadro.</p><p><strong>O segredo para não parecer um PowerPoint animado</strong> não está apenas no código — está na <em>pré-produção artesanal</em> (recortes em camadas 2.5D, halftone, textura de papel global, SVGs limpos) combinada a um <em>fluxo orientado pelo áudio</em> e às skills certas no Claude Code.</p>",
    steps: [
      {
        title: "Organize as pastas do projeto antes de animar",
        body: "<p>No estilo Vox, metade do visual nasce da organização dos materiais de apoio. Crie uma estrutura fixa separando <strong>áudio</strong> (que manda no tempo), <strong>recortes em camadas</strong>, <strong>mapas SVG</strong>, <strong>texturas</strong> e <strong>dados JSON</strong>.</p>",
        code: "meu-video-vox/\n├── DESIGN_SYSTEM.md            # Paleta, 3 fontes e física de movimento\n├── data/\n│   └── timeline.json           # Cenas com startSec, endSec, texto e dados\n├── public/\n│   ├── audio/\n│   │   └── locucao-final.mp3   # A régua absoluta da timeline\n│   ├── sfx/                    # paper.mp3, whoosh.mp3, tick.mp3, pop.mp3\n│   ├── cutouts/\n│   │   ├── cena01_bg.png       # Fundo limpo (preenchido)\n│   │   ├── cena01_mid.png      # Personagem/objeto recortado (halftone/P&B)\n│   │   └── cena01_fg.png       # Elemento frontal ou recorte de jornal\n│   ├── maps/\n│   │   └── mapa-editorial.svg  # Vetor limpo com IDs nomeados nas camadas\n│   └── textures/\n│       └── papel-grain.jpg     # Textura sutil para overlay global\n└── src/\n    └── components/             # TextureOverlay, Highlighter, StatCard, MapRoute...",
        codeLabel: "Estrutura de Pastas",
        tip: "Nunca jogue arquivos com nomes genéricos (img1.jpg). Nomear cada recorte por cena e plano (cena01_bg, cena01_mid, cena01_fg) permite que o Claude Code monte o paralaxe 2.5D de primeira."
      },
      {
        title: "Crie o projeto Remotion já com as Skills oficiais e o Plugin do Claude Code",
        body: "<p>O instalador oficial do Remotion já cria o projeto com as <strong>Agent Skills</strong> ativas (incluindo <code>/remotion-maps</code> para mapas editoriais e rotas animadas). No <strong>Claude Desktop (aba Code)</strong>, você também pode ir em <em>Customize → Plugins → Discover</em>, buscar <code>remotion</code> e clicar em <strong>Add</strong>.</p>",
        code: "# 1. Criar projeto novo já com as Agent Skills oficiais do Remotion\nnpx create-video@latest meu-video-vox --skills\ncd meu-video-vox\n\n# 2. (Alternativa via terminal) Instalar o plugin oficial no Claude Code\nclaude plugin marketplace add remotion-dev/claude-code-plugin\nclaude plugin install remotion@remotion\n\n# 3. Se já tiver um projeto Remotion criado, adicione as skills com:\nnpx remotion skills add",
        codeLabel: "Terminal",
        tip: "Reinicie o Claude Code após instalar o plugin. Para confirmar que tudo funcionou, teste /remotion-studio ou /remotion-best-practices em uma nova sessão na pasta do projeto."
      },
      {
        title: "Instale as skills editoriais e a biblioteca de 81 templates prontos",
        body: "<p>Enquanto a skill oficial ensina a sintaxe correta do Remotion, as skills da comunidade adicionam <strong>regras de direção de arte</strong> (eliminando fades chapados e movimento linear) e <strong>componentes prontos de gráficos, mapas e texto</strong>.</p>",
        code: "# 1. Skill de Motion Graphics + loop obrigatório de inspeção de frames (haidrrrry)\ngit clone https://github.com/haidrrrry/claude-remotion-skill.git /tmp/claude-remotion-skill\nmkdir -p ~/.claude/skills\ncp -r /tmp/claude-remotion-skill/remotion-motion-graphics ~/.claude/skills/\n\n# 2. Pacotes editoriais do iart-ai/motion-skills (instale só o que usar)\nnpx skills add iart-ai/map-animation-skills\nnpx skills add iart-ai/data-animation-skills\nnpx skills add iart-ai/explainer-video-skills\nnpx skills add iart-ai/kinetic-typography-skills\n\n# 3. Clonar os 81 templates prontos (gráficos, contadores, grain, highlight) como referência\ngit clone https://github.com/reactvideoeditor/remotion-templates.git _referencias/remotion-templates",
        codeLabel: "Terminal",
        tip: "Atenção ao instalar o claude-remotion-skill: copie a subpasta remotion-motion-graphics/ para dentro de ~/.claude/skills/ — o arquivo SKILL.md precisa ficar no primeiro nível da pasta da skill."
      },
      {
        title: "Trate as imagens e materiais de apoio (o \"molho\" editorial tátil)",
        body: "<p>O estilo Vox depende de <strong>textura física</strong> (papel, jornal, impressão) e <strong>profundidade real</strong>. Nunca jogue uma foto retangular crua na tela:</p><p>• <strong>Recorte 2.5D:</strong> divida fotos em 3 PNGs transparentes (<code>bg</code>, <code>mid</code>, <code>fg</code>) para animar escala e posição em velocidades diferentes.<br>• <strong>Halftone e P&amp;B contrastado:</strong> trate retratos e fotos de arquivo antes de levá-los para <code>public/cutouts/</code>.<br>• <strong>Overlay global:</strong> aplique um <code>&lt;TextureOverlay /&gt;</code> de papel/grain (10%–20% em <code>multiply</code>) no topo de todas as cenas.<br>• <strong>SVGs limpos e marca-texto:</strong> exporte mapas do Figma/Illustrator com IDs claros nas camadas para animar rotas com <code>strokeDashoffset</code>, e use um <code>&lt;Highlighter /&gt;</code> translúcido sobre manchetes.</p>",
        code: "// Overlay tátil global que unifica fotos reais e gráficos digitais\nexport const TextureOverlay: React.FC = () => (\n  <Img\n    src={staticFile('textures/papel-grain.jpg')}\n    style={{\n      position: 'absolute', inset: 0, width: '100%', height: '100%',\n      objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.14,\n      zIndex: 999, pointerEvents: 'none',\n    }}\n  />\n);\n\n// Em public/maps/mapa-editorial.svg, nomeie IDs claros para animar no código:\n// <path id=\"estado-parana\" ... />\n// <path id=\"rota-principal\" stroke-dasharray=\"1000\" ... />",
        codeLabel: "React / SVG",
        tip: "Para o efeito de papel vivo estilo colagem, alterne a posição ou rotação do <TextureOverlay /> a cada 4 ou 6 frames (ritmo de stop-motion em 5–6 fps) enquanto o vídeo flui a 30 fps."
      },
      {
        title: "Crie o DESIGN_SYSTEM.md (traduza referências em regras matemáticas)",
        body: "<p>Pedir <em>\"faça parecido com a Vox\"</em> gera resultados genéricos. Crie um arquivo <code>DESIGN_SYSTEM.md</code> na raiz do projeto travando paleta, exatamente 3 fontes e curvas de física que o Claude Code deverá obedecer em todas as cenas.</p>",
        code: "# DESIGN SYSTEM — Editorial Vox\n\n## Paleta Restrita\n- Fundo base: #F4F1EA (papel off-white) | Alternativo escuro: #1A1A1A\n- Texto principal: #141414 (sobre claro) | #F4F1EA (sobre escuro)\n- Destaque 1 (Marca-texto / Foco): #FFF200 (Amarelo Vox)\n- Destaque 2 (Alerta / Linha de dado): #E63946 (Vermelho Editorial)\n\n## Hierarquia Tipográfica (exatamente 3 fontes)\n1. Manchetes: Display / Serif de alto impacto (ex.: Newsreader / Playfair Display)\n2. Rótulos e eixos: Sans-Serif geométrica limpa (ex.: Inter / Plus Jakarta Sans)\n3. Números, datas e fontes: Monospace (ex.: JetBrains Mono / IBM Plex Mono)\n\n## Física de Movimento (PROIBIDO linear)\n- Spring padrão: { damping: 14, stiffness: 120, mass: 0.8 }\n- Curva padrão: Easing.bezier(0.22, 1, 0.36, 1) (entra rápido, freia macio)\n- Stagger entre elementos: 4 a 6 frames\n- Regra de composição: 1 foco principal + no máximo 1 apoio por cena",
        codeLabel: "DESIGN_SYSTEM.md",
        tip: "Organize seu banco pessoal de referências por mecânica visual ('revelar número', 'transição de mapa', 'pilha de recortes') e não pelo tema do vídeo."
      },
      {
        title: "Trabalhe no fluxo Áudio-Primeiro: roteiro em 2 colunas + timeline.json",
        body: "<p>No Remotion, <strong>a voz vem antes da animação</strong>. Divida o roteiro em 2 colunas (<em>Áudio</em> vs. <em>Visual</em>) em blocos de 3 a 8 segundos, grave a locução definitiva e extraia os timestamps com o Whisper para montar o <code>data/timeline.json</code> — assim o código calcula automaticamente o <code>from</code> e o <code>durationInFrames</code> de cada <code>&lt;Sequence&gt;</code>.</p>",
        code: "# 1. Extrair timestamps por palavra da locução fechada\nwhisper public/audio/locucao-final.mp3 --model medium --language Portuguese --word_timestamps True --output_format json --output_dir data/\n\n# 2. Estrutura de data/timeline.json lida pelo Remotion:\n[\n  {\n    \"sceneId\": \"abertura-tese\",\n    \"startSec\": 0.0,\n    \"endSec\": 5.4,\n    \"type\": \"headline-cutout\",\n    \"text\": \"Por que os mapas distorcem o tamanho real dos países?\",\n    \"highlightWords\": [\"distorcem\", \"tamanho real\"]\n  },\n  {\n    \"sceneId\": \"dado-mercator\",\n    \"startSec\": 5.4,\n    \"endSec\": 11.2,\n    \"type\": \"bar-comparison\",\n    \"data\": { \"labelA\": \"África\", \"valueA\": 30.3, \"labelB\": \"Groenlândia\", \"valueB\": 2.1, \"unit\": \"M km²\" }\n  }\n]",
        codeLabel: "Terminal / JSON",
        tip: "Se você ajustar um corte na voz depois, basta atualizar os segundos em timeline.json — nenhum componente de animação precisa ser reescrito."
      },
      {
        title: "Acople o Sound Design (SFX) direto dentro dos componentes",
        body: "<p>Gráficos silenciosos parecem amadores: o sound design responde por metade da percepção de qualidade. Salve 4 efeitos sutis em <code>public/sfx/</code> (<code>whoosh.mp3</code>, <code>tick.mp3</code>, <code>paper.mp3</code>, <code>pop.mp3</code>) e vincule o <code>&lt;Audio /&gt;</code> dentro do próprio componente da cena — assim o som dispara no frame exato sempre que o elemento aparecer.</p>",
        code: "import { Audio, staticFile } from 'remotion';\n\nexport const CutoutCard: React.FC<{ img: string }> = ({ img }) => (\n  <>\n    {/* Dispara o som de papel exatamente quando o recorte entra */}\n    <Audio src={staticFile('sfx/paper.mp3')} volume={0.35} />\n    {/* ...camadas do recorte com spring e sombra suave... */}\n  </>\n);",
        codeLabel: "React / Remotion",
        tip: "Mantenha os SFX discretos (volume entre 0.15 e 0.40) para dar textura tátil sem competir com a locução."
      },
      {
        title: "Prototipe no Remotion Studio, inspecione frames e renderize",
        body: "<p>Não espere o vídeo inteiro ficar pronto para descobrir um texto pequeno demais. Valide o ritmo ao vivo no <strong>Remotion Studio</strong>, renderize um trecho curto de 10 segundos, extraia frames com FFmpeg para conferir contraste e legibilidade no celular e só então rode o render completo.</p>",
        code: "# 1. Abrir o Remotion Studio no navegador para testar ritmo e cortes\nnpm run dev\n\n# 2. Renderizar apenas os primeiros 10s (300 frames a 30fps) para inspeção\nnpx remotion render MainVideo out/teste-10s.mp4 --frames=0-300\n\n# 3. Extrair 1 frame por segundo para conferir contraste e safe area\nffmpeg -i out/teste-10s.mp4 -vf fps=1 out/check_%03d.png\n\n# 4. Tudo validado? Renderize o MP4 final\nnpx remotion render MainVideo out/video-vox-final.mp4",
        codeLabel: "Terminal",
        tip: "Assista ao teste de 10s simulando tela de celular: se algum número ou fonte ficar apertado, ajuste a hierarquia no DESIGN_SYSTEM.md antes do render completo."
      }
    ],
    library: {
      title: "Biblioteca de Estudo & Referências (YouTube, Instagram e Pinterest)",
      description: "Curadoria editorial de vídeos e termos de pesquisa para estudar mecânica de movimento, textura, cortes, mapas e moodboards.",
      items: [
        {
          name: "I Made Vox-Style Motion Graphics Using Only Claude Code & Remotion",
          badge: "Remotion + Vox",
          description: "Demonstração prática montando camadas bg/mid/fg, recortes P&B com halftone, spring/interpolate e gráficos no Remotion.",
          link: "https://www.youtube.com/watch?v=7wuYBfE131U"
        },
        {
          name: "How VOX breaks the Digital Feel with Motion Graphics",
          badge: "Textura & Look",
          description: "Análise de como o estilo Vox quebra o visual frio/digital usando texturas de papel, timing e unificação de imagens.",
          link: "https://www.youtube.com/watch?v=sACZlG7z35Q"
        },
        {
          name: "How does Vox make their cuts look so smooth?",
          badge: "Transições",
          description: "Estudo curto e direto sobre continuidade de câmera e movimento fluido entre cenas.",
          link: "https://www.youtube.com/watch?v=KtEgj5hMEUk"
        },
        {
          name: "How To Edit Viral Documentaries Like VOX",
          badge: "Catálogo",
          description: "Repertório amplo de cenas típicas do gênero: jornais, recortes, fotos emolduradas, marcações de investigação e ritmo documental.",
          link: "https://www.youtube.com/watch?v=Ii3MVHwECys"
        },
        {
          name: "Create a Johnny Harris Style Animated Map Montage",
          badge: "Mapas",
          description: "Referência forte para mapas animados e narrativa geográfica — pilar central do estilo explicativo moderno.",
          link: "https://www.youtube.com/watch?v=wfgMiZDTvxE"
        },
        {
          name: "3 Easy VOX-style effects",
          badge: "Efeitos",
          description: "Demonstrações rápidas de recursos clássicos do estilo editorial para traduzir em componentes React.",
          link: "https://www.youtube.com/watch?v=ZPK_K5ep-vM"
        },
        {
          name: "How Vox makes images look like videos",
          badge: "Paralaxe 2.5D",
          description: "Como dar vida a fotos paradas separando foreground, midground e background em planos independentes.",
          link: "https://www.youtube.com/watch?v=KkckBGX6Yho"
        },
        {
          name: "Moodboards no Pinterest & Estudos no Instagram",
          badge: "Pesquisa",
          description: "Pinterest: editorial map design, halftone print design, newspaper typography layout, swiss grid infographic. Instagram: vox style motion graphics, editorial motion design, map animation motion.",
          link: "https://www.reactvideoeditor.com/remotion-templates"
        }
      ]
    },
    prompts: [
      {
        title: "1. Criar DESIGN_SYSTEM.md + src/theme.ts no estilo Vox",
        description: "Trava paleta, 3 fontes e constantes de spring/easing para todo o projeto antes de criar qualquer cena.",
        text: "Usando as skills do Remotion e o remotion-motion-graphics, crie o arquivo DESIGN_SYSTEM.md na raiz e o arquivo src/theme.ts com nossa identidade editorial estilo Vox:\n- Paleta: fundo papel #F4F1EA, escuro #1A1A1A, texto #141414, destaque amarelo #FFF200 e vermelho editorial #E63946.\n- 3 fontes via @remotion/google-fonts: Newsreader (manchetes), Inter (rótulos/gráficos) e JetBrains Mono (números/datas/fontes).\n- Presets de física: spring padrão { damping: 14, stiffness: 120, mass: 0.8 }, easing cubic-bezier(0.22, 1, 0.36, 1) e stagger de 5 frames.\n- Regra obrigatória: nenhuma animação linear e nenhuma chamada a geradores de vídeo por IA — tudo 100% determinístico em React/SVG com useCurrentFrame()."
      },
      {
        title: "2. Converter transcrição do Whisper em data/timeline.json",
        description: "Divide sua locução fechada em beats visuais de 3 a 8 segundos com tipo de cena e SFX sugerido.",
        text: "Leia a transcrição com timestamps em data/locucao-final.json e gere o arquivo data/timeline.json dividindo a narração em beats visuais de 3 a 8 segundos.\nPara cada cena, inclua: sceneId, startSec, endSec, type (escolha entre: headline-cutout, parallax-photo, bar-chart, line-chart, map-route, document-highlight), text, highlightWords (máximo 3 palavras-chave para o marca-texto) e sfx sugerido (paper, whoosh, tick ou pop).\nRespeite a regra de 1 foco principal + no máximo 1 elemento de apoio por cena."
      },
      {
        title: "3. Montar cena 2.5D com paralaxe, <Highlighter />, <TextureOverlay /> e SFX",
        description: "Gera uma cena editorial completa usando seus recortes reais, marca-texto sincronizado e som acoplado.",
        text: "Crie a cena \"abertura-tese\" no Remotion seguindo o DESIGN_SYSTEM.md e o tempo definido em data/timeline.json:\n1. Composição 1920x1080 (ou 1080x1920), 30fps, lendo a locução em public/audio/locucao-final.mp3.\n2. Camadas 2.5D usando public/cutouts/cena01_bg.png (zoom lento 1.0→1.04), cena01_mid.png (entra com spring padrão + leve deslocamento em X) e cena01_fg.png.\n3. Sobre o recorte de manchete, crie um componente <Highlighter /> em amarelo #FFF200 (mix-blend-mode: multiply) que risca da esquerda para a direita exatamente nos timestamps das highlightWords.\n4. Acople <Audio src={staticFile('sfx/paper.mp3')} volume={0.3} /> na entrada do recorte.\n5. Mantenha o <TextureOverlay /> global de papel/grain (opacity 0.14, multiply) por cima de tudo."
      },
      {
        title: "4. Loop de revisão visual quadro a quadro (antes do render final)",
        description: "Obriga o agente a renderizar um trecho curto, extrair frames e checar contraste, ritmo e hierarquia.",
        text: "Renderize um teste curto dos primeiros 10 segundos (--frames=0-300), extraia 1 frame por segundo em PNG com FFmpeg e inspecione visualmente cada imagem:\n1. Alguma animação ficou linear ou seca demais?\n2. Algum texto, número ou gráfico perde contraste ou fica pequeno demais para ler no celular?\n3. Há mais de 2 elementos competindo pela atenção no mesmo quadro?\n4. O <TextureOverlay /> está integrando fotos e vetores sem sujar a leitura?\nMe devolva a lista de ajustes por frame e só faça o render completo depois da minha aprovação."
      }
    ],
    checklist: [
      "Locução gravada/fechada primeiro e convertida em data/timeline.json com timestamps exatos",
      "Fotos tratadas em PNG recortado (bg/mid/fg) com halftone/P&B onde faz sentido; mapas e gráficos em SVG limpo (zero print pixelado)",
      "<TextureOverlay /> global (papel/grão 10%–20%) e DESIGN_SYSTEM.md com paleta restrita e 3 fontes aplicados",
      "Todas as entradas/saídas usando spring ou curvas bezier (zero movimento linear)",
      "SFX sutis (paper, whoosh, tick, pop) acoplados dentro dos componentes disparando no frame exato",
      "Trecho curto (--frames=0-300) renderizado e conferido em tamanho de tela de celular antes do render final"
    ],
    tags: ["Remotion", "Estilo Vox", "Motion Editorial", "Claude Code", "Skills", "React", "SVG", "Data Viz", "Paralaxe 2.5D", "Sem IA de Vídeo"]
  },
  {
    id: "sk-1796006400000",
    slug: "skill-watch-claude-assistir-qualquer-video",
    title: "Skill Watch: Faça o Claude Assistir Qualquer Vídeo (YouTube, Reels e TikTok) com Minuto Exato",
    summary: "Instale a skill gratuita Watch (claude-video) em 6 passos sem terminal e faça o Claude analisar quadros e falas de qualquer link do YouTube, Instagram ou TikTok no modo local — ideal para estudar ganchos, resumir aulas e achar cortes de Reels.",
    category: "Claude Code & Skills",
    difficulty: "Iniciante",
    duration: "15 min",
    date: "29 de novembro de 2026",
    icon: "👁️",
    accent: "from-orange-500 via-amber-500 to-rose-500",
    coverImage: "",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "Instagram",
      creator: "Laboratório de IA",
      handle: "@laboratoriodeia.br",
      postUrl: "https://www.instagram.com/laboratoriodeia.br",
      materialUrl: "https://drive.google.com/file/d/1fBWL7kgLcVJbVLLoAopE4uy7WbZYp5fg/view"
    },
    requirements: [
      "Claude Desktop (aba Code) ou Claude Code — não funciona no chat comum nem no Cowork",
      "Python, FFmpeg e yt-dlp (gratuitos; o próprio setup.py da skill ajuda a instalar o que faltar)",
      "Modo Local: 100% gratuito e privado (nada sai do seu computador e não precisa de chave de API)"
    ],
    tools: [
      {
        name: "Claude Video (Skill Watch)",
        type: "Skill",
        url: "https://github.com/bradautomates/claude-video",
        description: "Skill de Bradley Bonanno que extrai quadros e transcrição de vídeos (YouTube, Reels, TikTok ou arquivos locais) para o Claude analisar com timestamps exatos.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "yt-dlp",
        type: "Ferramenta",
        url: "https://github.com/yt-dlp/yt-dlp",
        description: "Usado nos bastidores pela skill Watch para baixar o vídeo e as legendas no modo local.",
        price: "Grátis",
        license: "Unlicense"
      },
      {
        name: "FFmpeg",
        type: "Ferramenta",
        url: "https://ffmpeg.org",
        description: "Usado para extrair os quadros-chave do vídeo localmente.",
        price: "Grátis",
        license: "LGPL / GPL"
      }
    ],
    intro: "<p>Quer estudar a estrutura de um Reel viral, resumir uma aula de 1 hora ou encontrar cortes prontos em um vídeo seu sem assistir tudo? A skill <strong>Watch</strong> (<code>bradautomates/claude-video</code>) entrega os quadros e a fala do vídeo direto para o Claude.</p><p><strong>Privacidade garantida:</strong> no <em>modo local</em>, nenhum dado do vídeo de cliente sai do seu computador e você não precisa de chave de API paga (no modo Gemini o vídeo é enviado ao Google).</p>",
    steps: [
      {
        title: "Instalar a skill Watch em 6 passos (sem terminal)",
        body: "<p>No <strong>Claude Desktop</strong>, vá em <strong>Customize</strong> na barra lateral → <strong>Plugins</strong> → <strong>Add</strong> → <strong>Add marketplace</strong> → <strong>Add from a repository</strong>.</p><p>Cole a URL do repositório e clique em <strong>Sync</strong>. Na lista que aparecer, encontre <strong>Watch</strong> e clique em instalar (só adicionar o endereço não instala).</p>",
        code: "https://github.com/bradautomates/claude-video",
        codeLabel: "URL do Repositório",
        tip: "Funciona apenas na aba Code do Claude Desktop e no Claude Code. Não funciona no chat comum nem no Cowork."
      },
      {
        title: "Fazer o primeiro pedido no modo local",
        body: "<p>Abra uma sessão <strong>Code</strong> e peça para o Claude usar a skill <code>watch</code> no modo local, detalhe <code>balanced</code> e só legendas. Na primeira execução, ele verifica se Python, FFmpeg e yt-dlp estão instalados.</p>",
        code: "Use a skill watch neste vídeo: [cole o link]\nNa configuração, escolha o modo local, detalhe balanced e só legendas.\nDepois me diga qual é o gancho, a estrutura e a chamada final, com o minuto de cada parte.",
        codeLabel: "Prompt no Claude Code",
        tip: "Se faltar algum programa no computador, peça: 'Use o setup.py da skill watch para ver o que falta e me ajude a instalar aqui.'"
      },
      {
        title: "Boas práticas para dar certo de primeira",
        body: "<p>A skill não assiste a todos os frames continuamente — ela separa quadros-chave (ex.: 50 quadros em um vídeo de 2 min) e lê toda a fala.</p><p>Para vídeos longos, peça um trecho específico (ex.: <em>'do minuto 12 ao 18'</em>). Se houver código ou planilha pequena na tela, peça <code>resolução 1024</code>.</p>",
        code: "Use a skill watch neste vídeo apenas do minuto 12 ao 18, em resolução 1024 para conseguir ler os textos e códigos na tela.",
        codeLabel: "Prompt Avançado",
        tip: "Funciona melhor em vídeos de até 10 minutos por vez para manter a análise precisa e rápida."
      }
    ],
    prompts: [
      {
        title: "1. Estudar um concorrente (Gancho + CTA)",
        description: "Analisa os primeiros segundos e a estratégia de retenção/comentários.",
        text: "Use a skill watch neste vídeo no modo local: [link]. Qual é o gancho visual e verbal dos primeiros 5 segundos, como ele mantém a retenção no meio e como pede o comentário no final? Me dê o minuto exato de cada parte."
      },
      {
        title: "2. Achar cortes de Reels em vídeo longo",
        description: "Identifica trechos autossuficientes de até 40 segundos.",
        text: "Use a skill watch neste vídeo: [link]. Quais trechos de até 40 segundos funcionam sozinhos como Reel ou Short, com gancho forte no início e conclusão clara?"
      },
      {
        title: "3. Resumir aula longa com timestamps",
        description: "Extrai os 5 pontos principais com minuto exato.",
        text: "Use a skill watch neste vídeo: [link]. Me dá os 5 pontos principais dessa aula com o minuto exato de cada um e os comandos ou ferramentas mostrados na tela."
      }
    ],
    checklist: [
      "Plugin Watch instalado e ativado (aba Code do Claude Desktop ou Claude Code)",
      "Python, FFmpeg e yt-dlp verificados via setup.py",
      "Modo local selecionado para vídeos privados ou de clientes",
      "Vídeos acima de 10 min fatiados por intervalo de minutos"
    ],
    tags: ["Claude Code", "Skill Watch", "claude-video", "Análise de Vídeo", "Reels", "yt-dlp", "FFmpeg"]
  },
  {
    id: "sk-1796002800000",
    slug: "claude-code-mais-codex-openai-40-dolares",
    title: "Claude + Codex por US$ 40/mês: Use o Plugin Oficial da OpenAI Dentro do Claude Code",
    summary: "Em vez de pagar US$ 100 no plano Max, combine Claude Pro (US$ 20) + ChatGPT Plus (US$ 20) com o plugin oficial codex-plugin-cc: o Claude planeja e o Codex executa tarefas braçais e revisa o código usando o limite do ChatGPT.",
    category: "Automação & Workflows",
    difficulty: "Intermediário",
    duration: "20 min",
    date: "29 de novembro de 2026",
    icon: "⚡",
    accent: "from-emerald-500 via-teal-500 to-sky-600",
    coverImage: "",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "Instagram / Guia Web",
      creator: "Avora AI (@gut1n)",
      handle: "@gut1n",
      postUrl: "https://www.instagram.com/gut1n",
      materialUrl: "https://guias.avoraai.io/j26/guia.pdf"
    },
    requirements: [
      "Claude Pro (US$ 20/mês) com Claude Code instalado",
      "Conta do ChatGPT (Plus de US$ 20/mês recomendado; conta grátis funciona com acesso limitado para testar)",
      "Node.js 18.18+ (gratuito; se não tiver, peça ao próprio Claude Code: 'instala o Node.js pra mim')"
    ],
    tools: [
      {
        name: "Codex Plugin for Claude Code",
        type: "Repositório",
        url: "https://github.com/openai/codex-plugin-cc",
        description: "Plugin oficial da OpenAI que integra o Codex dentro do Claude Code para revisões, execuções em segundo plano e divisão de carga.",
        price: "Grátis (usa sua conta ChatGPT)",
        license: "Open Source"
      },
      {
        name: "Claude Code",
        type: "Ferramenta",
        url: "https://claude.ai/install.sh",
        description: "Agente de terminal da Anthropic incluído a partir do plano Claude Pro.",
        price: "US$ 20/mês (Claude Pro)",
        license: "Proprietário"
      },
      {
        name: "Node.js 18.18+",
        type: "Ferramenta",
        url: "https://nodejs.org",
        description: "Runtime necessário para executar o plugin do Codex.",
        price: "Grátis",
        license: "MIT"
      }
    ],
    intro: "<p>Muita gente acha que precisa assinar o plano Max de US$ 100 do Claude para dar conta de projetos pesados. A estratégia deste guia é somar <strong>Claude Pro (US$ 20) + ChatGPT Plus (US$ 20)</strong> usando o plugin oficial da OpenAI (<code>openai/codex-plugin-cc</code>).</p><p><strong>Por que funciona:</strong> tudo o que o Codex executa ou revisa sai do limite do ChatGPT, não do Claude — funcionando como um segundo par de olhos que dobra seu fôlego de produção.</p>",
    steps: [
      {
        title: "Instalar o Claude Code e o plugin do Codex",
        body: "<p>Se ainda não tem o Claude Code, instale no Mac/Linux pelo terminal. Depois, abra o Claude Code e rode os três comandos abaixo para adicionar a loja da OpenAI, instalar o plugin e recarregar.</p>",
        code: "# 1. Instalar o Claude Code (Mac/Linux)\ncurl -fsSL https://claude.ai/install.sh | bash\n\n# 2. Dentro do Claude Code (um comando por vez):\n/plugin marketplace add openai/codex-plugin-cc\n/plugin install codex@openai-codex\n/reload-plugins",
        codeLabel: "Terminal / Claude Code",
        tip: "Ao rodar /plugin install, o Claude Code abre um painel de confirmação para você escolher onde instalar."
      },
      {
        title: "Conectar sua conta do ChatGPT",
        body: "<p>Execute o setup para o plugin verificar se o Codex está pronto no seu computador e fazer o login na sua conta da OpenAI.</p>",
        code: "/codex:setup\n!codex login",
        codeLabel: "Claude Code",
        tip: "Note a exclamação na frente de !codex login para rodar o comando de autenticação no terminal."
      },
      {
        title: "Usar os comandos do dia a dia em segundo plano",
        body: "<p>Use <code>/codex:review</code> para revisar alterações sem mexer em nada, <code>/codex:adversarial-review</code> para uma revisão crítica ('do contra') e <code>/codex:rescue</code> para delegar correções. Sempre adicione <code>--background</code> em tarefas longas.</p>",
        code: "/codex:review --background\n/codex:status\n/codex:result",
        codeLabel: "Claude Code",
        tip: "Evite ligar /codex:setup --enable-review-gate sem acompanhar, pois a revisão automática a cada resposta pode gerar um vai-e-volta longo e gastar seu limite rápido."
      }
    ],
    prompts: [
      {
        title: "1. Planejar e identificar tarefas braçais (Claude pensa)",
        description: "O Claude cria o plano e separa o que pode ser delegado ao Codex.",
        text: "Quero [O QUE VOCÊ QUER FAZER]. Antes de mexer em qualquer coisa, me mostra um plano em passos curtos e me diz quais passos são trabalho braçal que dá pra passar pro Codex."
      },
      {
        title: "2. Delegar passos em segundo plano (Codex executa)",
        description: "Mantém você trabalhando com o Claude enquanto o Codex executa.",
        text: "Passa pro Codex os passos [NÚMEROS DOS PASSOS] do plano, um de cada vez, em segundo plano. Enquanto isso, você cuida dos outros. Quando ele terminar, confere o que ele fez e me resume."
      },
      {
        title: "3. Revisão crítica antes de finalizar",
        description: "Usa o Codex como segundo par de olhos para evitar bugs ou perda de dados.",
        text: "/codex:adversarial-review --background vê se o que foi feito pode quebrar alguma coisa ou perder dado, e questiona se tinha um jeito mais simples."
      }
    ],
    checklist: [
      "Node.js 18.18+ e Claude Code instalados",
      "Plugin codex@openai-codex instalado e recarregado (/reload-plugins)",
      "/codex:setup e !codex login validados com sua conta ChatGPT",
      "Uso de --background nos comandos longos para não travar o fluxo"
    ],
    tags: ["Claude Code", "OpenAI Codex", "codex-plugin-cc", "Produtividade", "Workflows", "Avora AI"]
  },
  {
    id: "sk-1796000500000",
    slug: "tutor-idiomas-claude-projects-e-react-artifact",
    title: "Tutor de Idiomas no Claude: Crie Seu Professor Particular em 5 Minutos (ou App Completo em React)",
    summary: "Configure um Claude Project com instruções de tutor que conversa por voz, corrige sua pronúncia e cria flashcards — ou gere um web app completo em React (Artifact) com microfone, alfabeto clicável e tradutor palavra por palavra.",
    category: "Automação & Workflows",
    difficulty: "Iniciante",
    duration: "10 min",
    date: "29 de novembro de 2026",
    icon: "🗣️",
    accent: "from-indigo-500 via-purple-500 to-pink-500",
    coverImage: "",
    author: "Daniel Souza",
    authorAvatar: "assets/daniel_souza.jpg",
    authorInstagram: "https://www.instagram.com/7danielsouza/",
    source: {
      platform: "Google Drive",
      creator: "Marc Shawn Brown",
      handle: "",
      postUrl: "",
      materialUrl: "https://drive.google.com/file/d/18R4zJj_gU73EGu8AR2TErfDKvccLSp7Q/view"
    },
    requirements: [
      "Conta no Claude (app desktop/mobile ou claude.ai)",
      "Modo Voz no app do Claude (para o Caminho A) ou navegador Chrome desktop (para testar microfone/TTS no Caminho B)"
    ],
    tools: [
      {
        name: "Claude Projects",
        type: "Plataforma",
        url: "https://claude.ai",
        description: "Espaço de trabalho com instruções fixas e memória de contexto entre sessões para manter seu histórico de aprendizado.",
        price: "Incluso no Claude",
        license: "Proprietário"
      },
      {
        name: "Claude Artifacts (React)",
        type: "Plataforma",
        url: "https://claude.ai",
        description: "Gera um web app interativo em React de arquivo único com reconhecimento de voz, Text-to-Speech e flashcards.",
        price: "Incluso no Claude",
        license: "Proprietário"
      }
    ],
    intro: "<p>Você não precisa pagar por aplicativos caros de idiomas quando pode transformar o Claude em um professor paciente que lembra do seu nível e conversa em tempo real.</p><p>Este guia traz dois caminhos: o <strong>Caminho A</strong> (pronto em 5 minutos, sem código, via Claude Projects + Modo Voz) e o <strong>Caminho B</strong> (um app web completo estilo СЛОВО gerado em um único Artifact React).</p>",
    steps: [
      {
        title: "Caminho A (5 min): Criar o Claude Project com instruções de Tutor",
        body: "<p>No Claude, clique em <strong>Projects → Create project</strong>, dê o nome <code>Language Tutor — [Seu Idioma]</code> e cole o bloco de instruções abaixo em <strong>Project instructions</strong> (substituindo os colchetes pelo seu idioma e nível).</p>",
        code: "You are my personal language tutor. Your name is [PICK A NAME, e.g. Misha].\n\nMY DETAILS:\n- Language I am learning: [LANGUAGE]\n- My current level: [Beginner / Intermediate / Advanced]\n- Conversations I most want to be able to have: [e.g. ordering food, small talk, travel]\n\nHOW YOU TEACH ME:\n1. Speak to me mostly in [LANGUAGE], at my level. Use short sentences if beginner.\n2. Every time you reply in [LANGUAGE], also give me phonetic pronunciation and translation underneath.\n3. Correct mistakes kindly: show what I wrote, the corrected version, and a one-line explanation.\n4. Keep replies to 1-2 sentences and end with a simple question.\n5. Role-play real situations (barista, taxi, interview) when asked.\n6. Break down photos of my handwriting word by word with grammar notes.\n7. Build 10-word flashcard lists or short stories using only words I've learned.\n8. Track what I learned and review old words gently. NEVER dump grammar lectures.",
        codeLabel: "Project Instructions",
        tip: "No app mobile do Claude, toque no ícone de microfone para ativar o Modo Voz e praticar conversação em voz alta."
      },
      {
        title: "Caminho B (App Completo): Gerar um Web App React em Artifact",
        body: "<p>Se preferir uma interface visual com botão de microfone, alfabeto clicável com áudio, baralhos de flashcards e tradutor palavra por palavra, abra um chat normal (fora do Project) e cole o prompt de construção abaixo.</p>",
        code: "Build me a complete language-learning web app as a single React artifact.\nLanguage: [LANGUAGE] | My level: [Beginner / Intermediate / Advanced]\nInclude 4 tabs:\n1. CHAT — voice tutor using browser speech recognition + TTS, pronunciation, translation, correction box, and role-play scenarios.\n2. ALPHABET — full alphabet with tap-to-hear TTS and example words.\n3. VOCAB — preset flashcard decks + custom 10-card generator by topic.\n4. TRANSLATE — two-way translation with word-by-word grammar breakdown.\nTrack daily streak and words learned with persistent progress. Make the design bold and clean.",
        codeLabel: "Prompt do Artifact",
        tip: "Teste o microfone e o áudio no Chrome desktop primeiro, pois navegadores internos de apps no celular costumam bloquear a API de voz."
      }
    ],
    prompts: [
      {
        title: "1. Iniciar role-play de situação real",
        description: "Ideal para começar uma sessão rápida no Caminho A.",
        text: "Let's have a conversation. Pretend you are a barista in a cafe and I am ordering coffee. Start."
      },
      {
        title: "2. Gerar flashcards por tema",
        description: "Cria uma lista limpa com pronúncia e tradução.",
        text: "Build me a flashcard list of 10 words for travel."
      },
      {
        title: "3. Corrigir caligrafia por foto",
        description: "Anexe uma foto do seu caderno e envie este pedido.",
        text: "Break down what I wrote in this photo word by word, explain the grammar notes, and tell me my mistakes."
      }
    ],
    checklist: [
      "Projeto criado em Claude Projects com suas preferências de idioma e nível",
      "Modo Voz testado no app mobile ou leitura em voz alta no desktop",
      "Caminho B (Artifact React) testado no Chrome desktop se quiser interface com flashcards e streak"
    ],
    tags: ["Claude Projects", "Claude Artifacts", "React", "Idiomas", "Voz", "Produtividade"]
  },
  {
    id: "sk-1795999200000",
    slug: "motion-graphics-3d-claude-code-threejs",
    title: "Motion Graphics 3D com Claude Code + Three.js: Cenas de Estúdio Sem Assinaturas",
    summary: "Aprenda a instalar as skills gratuitas de Three.js (r186, WebGL e WebGPU) no Claude Code para gerar animações 3D de produtos, ícones e cenas cinematográficas a partir de referências visuais — sem After Effects ou assinaturas externas.",
    category: "Animação em Código",
    difficulty: "Intermediário",
    duration: "35 min",
    date: "29 de novembro de 2026",
    icon: "🧊",
    accent: "from-cyan-500 via-blue-500 to-indigo-600",
    coverImage: "",
    author: "Redação Motionflix",
    source: {
      platform: "YouTube",
      creator: "Felipe Borges",
      handle: "@FelipeBorgesFalaIA",
      postUrl: "https://youtu.be/kqB_IFcQfAg",
      materialUrl: "https://tally.so/r/Bz0qk5"
    },
    requirements: [
      "Node.js 18+ (para npx skills add e servidor local / Vite)",
      "Claude Code (ou Cursor / Codex)",
      "FFmpeg ou Playwright (opcional, para gravar o canvas WebGL/WebGPU em MP4 frame a frame)",
      "Uma imagem ou vídeo curto de referência para guiar iluminação, câmera e movimento"
    ],
    tools: [
      {
        name: "Three.js Skills (CloudAI-X)",
        type: "Skill",
        url: "https://github.com/CloudAI-X/threejs-skills",
        description: "14 skills modulares atualizadas para Three.js r186, React Three Fiber 9.8, WebGPURenderer e TSL (materiais, luzes, shaders e animação).",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Three.js Claude Skill Package",
        type: "Skill",
        url: "https://github.com/Impertio-Studio/Three.js-Claude-Skill-Package",
        description: "24 skills determinísticas para Three.js, WebGL, WebGPU, React Three Fiber, Drei e física 3D no Claude Code.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "WebGL Animation Skills (iart.ai)",
        type: "Skill",
        url: "https://github.com/iart-ai/webgl-animation-skills",
        description: "Pack de skills focadas em animações 3D e WebGL para agentes de código.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Material da Comunidade Fala IA",
        type: "Documentação",
        url: "https://tally.so/r/Bz0qk5",
        description: "Material de apoio gratuito compartilhado por Felipe Borges na descrição do vídeo.",
        price: "Grátis",
        license: "Comunidade"
      }
    ],
    intro: "<p>Sem skills, o Claude Code mistura APIs antigas de Three.js (<code>r140–r160</code>) com versões atuais, gerando erros de shader, iluminação chapada e câmera travada.</p><p>Ao carregar as skills do <code>CloudAI-X/threejs-skills</code>, o agente passa a dominar <strong>Three.js r186</strong>, <strong>WebGPURenderer</strong> e <strong>TSL</strong> — usando <code>HDRLoader</code>, <code>Timer</code>, materiais PBR realistas, pós-processamento (<code>Bloom</code>, <code>DOF</code>) e movimento de câmera suave a partir de uma referência visual.</p>",
    steps: [
      {
        title: "Instalar as skills de Three.js do jeito certo",
        body: "<p>Use o CLI oficial (<code>npx skills add</code>) ou copie apenas o conteúdo da subpasta <code>skills/</code> para <code>~/.claude/skills/</code>.</p>",
        code: "# Opção A (Recomendada): Instalar via skills CLI\nnpx skills add cloudai-x/threejs-skills\n\n# Opção B (Manual): Copiar as 14 subpastas de skills/ para o Claude Code\ngit clone https://github.com/CloudAI-X/threejs-skills.git\nmkdir -p ~/.claude/skills && cp -r threejs-skills/skills/* ~/.claude/skills/",
        codeLabel: "Terminal",
        tip: "Erro comum nos comentários do vídeo: nunca clone o repositório inteiro direto dentro de ~/.claude/skills/threejs-skills sem copiar a subpasta skills/* — o Claude exige que o arquivo SKILL.md esteja no primeiro nível de cada pasta de skill."
      },
      {
        title: "Recriar um Motion 3D a partir de uma referência",
        body: "<p>Salve um print ou vídeo curto de referência na pasta do projeto (<code>refs/ref.png</code> ou <code>refs/ref.mp4</code>) e peça ao Claude Code para decompor geometria, materiais PBR, iluminação HDRI, movimento de câmera e pós-processamento antes de escrever o código.</p>",
        code: "# Criar projeto rápido com Vite + Three.js r186\nnpm create vite@latest motion-3d -- --template vanilla\ncd motion-3d && npm install three@latest",
        codeLabel: "Terminal",
        tip: "Peça ao Claude para expor controles de camera.fov, bloomStrength e timelineProgress em um painel simples ou via teclado — assim você ajusta o enquadramento em tempo real antes de exportar."
      },
      {
        title: "Exportar a cena 3D em MP4 com 60fps limpos",
        body: "<p>Para transformar o canvas WebGL/WebGPU em vídeo pronto para Reels ou edição, peça ao Claude para adicionar um modo de <strong>render determinístico frame a frame</strong> (avançando o <code>Timer</code> em passos fixos de <code>1/60s</code> e salvando os frames ou gravando via Playwright + FFmpeg).</p>",
        code: "# Converter sequência de frames PNG gerada pelo canvas em MP4 60fps\nffmpeg -framerate 60 -i frames/frame_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 16 out/motion_3d.mp4",
        codeLabel: "Terminal",
        tip: "Renderizar frame a frame em vez de gravar a tela ao vivo garante 0 engasgos (dropped frames) mesmo em cenas pesadas com shaders e pós-processamento."
      }
    ],
    library: {
      title: "Principais Módulos do Three.js Skills (r186)",
      description: "Cada módulo ensina padrões atuais de código para evitar APIs depreciadas.",
      items: [
        {
          name: "threejs-fundamentals & geometry",
          badge: "Base",
          description: "Setup de cena, câmeras, Timer, BufferGeometry, instancing e BatchedMesh.",
          link: "https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-fundamentals"
        },
        {
          name: "threejs-materials & lighting",
          badge: "Realismo",
          description: "Materiais PBR, node materials, sombras físicas e HDRLoader para iluminação de estúdio.",
          link: "https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-lighting"
        },
        {
          name: "threejs-shaders & postprocessing",
          badge: "Look",
          description: "ShaderMaterial, TSL (Three Shading Language), EffectComposer e RenderPipeline WebGPU.",
          link: "https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-shaders"
        },
        {
          name: "threejs-animation & react-three-fiber",
          badge: "Movimento",
          description: "Keyframes, AnimationMixer, morph targets e integração com React Three Fiber 9.8.",
          link: "https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-animation"
        }
      ]
    },
    prompts: [
      {
        title: "1. Recriar uma cena 3D a partir de referência",
        description: "Decompõe iluminação, materiais e movimento de câmera com base em uma imagem.",
        text: "Analise a referência em refs/ref.png. Usando as skills de threejs-materials, threejs-lighting, threejs-animation e threejs-postprocessing, crie uma cena 3D em Three.js r186 em 1080×1920 replicando a iluminação de estúdio, reflexos metálicos/glass e movimento orbital suave da câmera com easing exponencial."
      },
      {
        title: "2. Animar produto ou ícone 3D para Reels",
        description: "Gera loop perfeito de 6 segundos a 60fps pronto para exportação frame a frame.",
        text: "Crie uma animação 3D de 6 segundos (loop perfeito a 60fps) de um smartphone/card flutuando com iluminação rim-light ciano e roxa, partículas sutis de profundidade e Bloom controlado. Adicione suporte para avançar o tempo deterministicamente frame a frame para exportação em MP4."
      },
      {
        title: "3. Corrigir visual 'plástico' e melhorar realismo",
        description: "Substitui luzes básicas por HDRI de estúdio e tone mapping ACESFilmic.",
        text: "Revise os materiais e luzes da cena atual usando threejs-lighting e threejs-materials: substitua luzes básicas por um environment HDRI de estúdio, ajuste roughness/metalness para resposta PBR realista e adicione ACESFilmicToneMapping."
      }
    ],
    checklist: [
      "Skills threejs-* visíveis dentro de ~/.claude/skills/ (com SKILL.md no primeiro nível)",
      "Projeto rodando com three@latest (r186+) sem avisos de API depreciada",
      "Iluminação configurada com HDRLoader / environment map e tone mapping (ACESFilmic)",
      "Animação usando curvas de easing suaves e duração definida (ex.: 6s @ 60fps)",
      "Exportação validada em MP4 1080×1920 sem engasgos"
    ],
    tags: ["Claude Code", "Three.js", "Motion 3D", "WebGL", "WebGPU", "Felipe Borges", "Skills", "Animação em Código"]
  },
  {
    id: "sk-1795995600000",
    slug: "estilo-curiosidades-claude-code-documentario-colagem",
    title: "Estilo Curiosidades no Claude Code: Edite Reels Estilo Documentário em Colagem (Com Painel de Aprovação)",
    summary: "Instale a skill open-source edicao-estilo-curiosidades no Claude Code e transforme um vídeo bruto falando para a câmera em um Reel 9:16 estilo documentário em colagem — com mesa escura, legenda amarela, 25 princípios visuais e painel HTML de aprovação.",
    category: "Claude Code & Skills",
    difficulty: "Intermediário",
    duration: "60 min",
    date: "29 de novembro de 2026",
    icon: "🎞️",
    accent: "from-amber-500 via-orange-500 to-rose-600",
    coverImage: "",
    author: "Redação Motionflix",
    source: {
      platform: "GitHub / YouTube",
      creator: "Felipe Borges",
      handle: "@FelipeBorgesFalaIA",
      postUrl: "https://www.youtube.com/@FelipeBorgesFalaIA",
      materialUrl: "https://github.com/Felpborges/edicao-estilo-curiosidades"
    },
    requirements: [
      "Claude Code (ou app do Claude com acesso a arquivos e terminal)",
      "Python 3.10+ e pip",
      "FFmpeg instalado no sistema (brew install ffmpeg / winget install ffmpeg / apt install ffmpeg)",
      "whisper.cpp (whisper-cli) com o modelo ggml-large-v3-turbo.bin",
      "Um vídeo vertical bruto (1080×1920)"
    ],
    tools: [
      {
        name: "Edição Estilo Curiosidades",
        type: "Skill",
        url: "https://github.com/Felpborges/edicao-estilo-curiosidades",
        description: "Skill em português para Claude Code que edita Reels 9:16 no estilo documentário em colagem com 25 princípios visuais e painel HTML de aprovação.",
        price: "Grátis (vídeos editados podem ser usados comercialmente)",
        license: "CC BY-NC 4.0"
      },
      {
        name: "whisper.cpp",
        type: "Ferramenta",
        url: "https://github.com/ggml-org/whisper.cpp",
        description: "Implementação em C/C++ do Whisper para transcrição local rápida e alinhamento preciso de palavras (ctx.ataque).",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "FFmpeg",
        type: "Ferramenta",
        url: "https://ffmpeg.org",
        description: "Motor de processamento de áudio e vídeo usado nos cortes, normalização e renderização final.",
        price: "Grátis",
        license: "LGPL / GPL"
      }
    ],
    intro: "<p>Criada por <strong>Felipe Borges (@FelipeBorgesFalaIA)</strong> a partir da análise quadro a quadro de 5 reels de referência (<code>@fineasjackson</code>), esta skill transforma o Claude Code em um editor estilo <em>documentário em colagem</em>.</p><p><strong>Regra central:</strong> 79% a 86% do tempo é cena em tela cheia sobre mesa escura (<code>#100e0c</code> / <code>#221f1d</code>), com cartões de borda clara, discos creme, legenda amarela em tarja escura e cortes secos amarrados exatamente ao ataque da palavra.</p>",
    steps: [
      {
        title: "Clonar a skill na pasta do Claude Code",
        body: "<p>Baixe o repositório oficial diretamente para o diretório de skills do Claude Code no seu sistema.</p>",
        code: "# macOS / Linux\ngit clone https://github.com/Felpborges/edicao-estilo-curiosidades.git ~/.claude/skills/edicao-estilo-curiosidades\n\n# Windows (PowerShell)\ngit clone https://github.com/Felpborges/edicao-estilo-curiosidades.git \"$env:USERPROFILE\\.claude\\skills\\edicao-estilo-curiosidades\"",
        codeLabel: "Terminal",
        tip: "Para atualizar a skill no futuro, basta rodar: git -C ~/.claude/skills/edicao-estilo-curiosidades pull"
      },
      {
        title: "Instalar dependências Python e verificar o ambiente",
        body: "<p>Entre na pasta da skill, instale os pacotes Python necessários (<code>numpy</code>, <code>opencv</code>, <code>Pillow</code>) e execute o script de diagnóstico para confirmar se <code>ffmpeg</code>, <code>whisper-cli</code> e o modelo <code>ggml-large-v3-turbo.bin</code> estão prontos.</p>",
        code: "cd ~/.claude/skills/edicao-estilo-curiosidades\npip install -r requirements.txt\npython3 ferramentas/verifica_ambiente.py",
        codeLabel: "Terminal",
        tip: "Se o modelo do whisper.cpp estiver em outra pasta, defina a variável WHISPER_MODEL ou salve em ~/.cache/whisper-cpp/ggml-large-v3-turbo.bin."
      },
      {
        title: "Rodar o pipeline e escolher os designs no Painel HTML",
        body: "<p>Abra o Claude Code na pasta do seu vídeo bruto e peça a edição. O Claude corta silêncios e erros, divide o vídeo em trechos e <strong>abre um painel HTML local</strong> com exatamente <strong>3 opções visuais (A, B, C)</strong> por trecho e a recomendação marcada.</p><p>Você escolhe os designs, clica em <em>Copiar plano</em>, cola no chat, fornece suas imagens/prints e o motor Python renderiza o Reel final.</p>",
        code: "# Dentro da pasta com o seu vídeo bruto (ex.: meu-reel.mp4):\nclaude\n\n# No chat do Claude Code, peça:\nEdita esse vídeo no estilo curiosidades. O bruto é meu-reel.mp4, o tema é [o assunto].",
        codeLabel: "Claude Code",
        tip: "Qualidade antes da velocidade: reserve cerca de 1 hora por Reel para aprovar o painel e validar as imagens do seu tema."
      }
    ],
    library: {
      title: "Destaques dos 25 Princípios Visuais (P01 a P25)",
      description: "Biblioteca de composição medida quadro a quadro incluída em references/principios/.",
      items: [
        {
          name: "Legendas & Tipografia (P01–P05)",
          badge: "Texto",
          description: "Legenda amarela em tarja escura (P01), título sobre o rosto (P02), palavra a palavra (P03), rótulo digitado (P04) e etiqueta de papel (P05).",
          link: "https://github.com/Felpborges/edicao-estilo-curiosidades/blob/main/references/principios/_INDICE.md"
        },
        {
          name: "Cartões & Câmera Viva (P06–P13)",
          badge: "Colagem",
          description: "Imagem em cartão inclinado com câmera viva (P06), pilha de cartões (P08), cartão que cai por cima (P09) e viagem de câmera entre peças (P11).",
          link: "https://github.com/Felpborges/edicao-estilo-curiosidades/blob/main/references/principios/_INDICE.md"
        },
        {
          name: "Recortes, Mapas & 3D (P14–P25)",
          badge: "Avançado",
          description: "Disco creme com recorte (P14), lupa circular (P15), documento com marca-texto (P20), mapa com marcação (P22) e cena 3D narrativa (P24).",
          link: "https://github.com/Felpborges/edicao-estilo-curiosidades/blob/main/references/principios/_INDICE.md"
        }
      ]
    },
    prompts: [
      {
        title: "1. Iniciar edição completa no Estilo Curiosidades",
        description: "Dispara o fluxo completo: corte limpo, transcrição e abertura do painel HTML.",
        text: "Edita esse vídeo no estilo curiosidades. O bruto é meu-reel.mp4, o tema é [descreva o assunto]."
      },
      {
        title: "2. Abrir apenas o painel de planejamento",
        description: "Útil para revisar ou alterar as escolhas de design de um projeto em andamento.",
        text: "Abre o painel de edição desse vídeo."
      },
      {
        title: "3. Trocar princípio visual de um trecho específico",
        description: "Ajusta o design mantendo as regras de piso de leitura e corte seco no ataque da palavra.",
        text: "No trecho 04, troque a opção escolhida para pilha de cartões (P08) e mantenha a transição por corte seco exatamente no ataque da palavra."
      }
    ],
    checklist: [
      "python3 ferramentas/verifica_ambiente.py retornou tudo OK (ffmpeg, whisper-cli, numpy, opencv, Pillow)",
      "Vídeo bruto em 9:16 (1080×1920) na pasta de trabalho",
      "Painel HTML revisado com escolha A/B/C para cada trecho",
      "Imagens do tema aprovadas e conferidas (sem dados sensíveis ou marcas não autorizadas)",
      "Render final conferido com a lista do que foi e do que não foi verificado"
    ],
    tags: ["Claude Code", "Skills", "Estilo Curiosidades", "Felipe Borges", "Reels", "FFmpeg", "whisper.cpp", "Documentário em Colagem"]
  },
  {
    id: "sk-1795992000000",
    slug: "stack-video-ia-14-repositorios-claude-code-ffmpeg-motion",
    title: "Stack Completa de Vídeo com IA: 14 Repositórios Open Source para Claude Code, FFmpeg e Motion",
    summary: "Guia prático que transforma uma lista de 14 repositórios open-source em um pipeline real de produção: baixe e transcreva takes, edite com FFmpeg via MCP, gere Reels automáticos e anime motion graphics e 3D direto em código.",
    category: "Claude Code & Skills",
    difficulty: "Intermediário",
    duration: "15 min",
    date: "29 de novembro de 2026",
    icon: "🎬",
    accent: "from-violet-500 to-fuchsia-600",
    coverImage: "",
    author: "Redação Motionflix",
    source: {
      platform: "Google Docs",
      creator: "Curadoria de Repositórios GitHub",
      handle: "",
      postUrl: "",
      materialUrl: "https://docs.google.com/document/u/0/d/1y0D_YQqIY6yKonPhElAlZ8v9agBNMGA9OTK8rswPEfM/mobilebasic?pli=1"
    },
    requirements: [
      "Node.js 18+ (para rodar npx skills add e projetos Remotion/HTML)",
      "Python 3.10+ e pip (para yt-dlp, whisper e MotionClone)",
      "FFmpeg instalado no sistema (brew install ffmpeg no Mac ou winget install Gyan.FFmpeg no Windows)",
      "Um agente de código compatível: Claude Code, Codex ou Cursor"
    ],
    tools: [
      {
        name: "yt-dlp",
        type: "Ferramenta",
        url: "https://github.com/yt-dlp/yt-dlp",
        description: "Downloader de áudio e vídeo em linha de comando para capturar referências, B-rolls e takes em alta qualidade.",
        price: "Grátis",
        license: "Unlicense"
      },
      {
        name: "OpenAI Whisper",
        type: "Ferramenta",
        url: "https://github.com/openai/whisper",
        description: "Reconhecimento de fala robusto para gerar transcrições e legendas (.srt/.json) com timestamps precisos localmente.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "FFmpeg Skill (kajisho5)",
        type: "Skill",
        url: "https://github.com/kajisho5/ffmpeg-skill",
        description: "Editor local para agentes com 42 ferramentas FFmpeg e servidor MCP: cortes, legendas, reframe 9:16 e loudness sem nuvem.",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "Claude FFmpeg Skill (ychoi-kr)",
        type: "Skill",
        url: "https://github.com/ychoi-kr/claude-ffmpeg-skill",
        description: "Skill enxuta para ensinar o Claude Code a montar e executar pipelines FFmpeg complexos via terminal.",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "Ghost Editor",
        type: "Skill",
        url: "https://github.com/kurbaitaev/ghost-editor",
        description: "Editor open-source para Claude Code: entra um take bruto de talking-head, sai um Reel finalizado em até 19 estilos visuais.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Claude Shorts",
        type: "Skill",
        url: "https://github.com/AgriciDaniel/claude-shorts",
        description: "Converte vídeos longos em Shorts com score de ganchos por IA, legendas animadas em Remotion e corte inteligente por áudio.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Three.js Skills (CloudAI-X)",
        type: "Skill",
        url: "https://github.com/CloudAI-X/threejs-skills",
        description: "Skills para criar cenas 3D, shaders e animações WebGL com Three.js guiadas por agente de código.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Three.js Claude Skill Package",
        type: "Skill",
        url: "https://github.com/Impertio-Studio/Three.js-Claude-Skill-Package",
        description: "24 skills determinísticas para Three.js, WebGL, WebGPU, React Three Fiber, Drei e física 3D no Claude Code.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Motion Skills (iart.ai)",
        type: "Skill",
        url: "https://github.com/iart-ai/motion-skills",
        description: "56 skills divididas em 19 pacotes (tipografia cinética, mapas estilo Vox, data-viz, lower thirds, Manim e WebGL) com loop de verificação visual.",
        price: "Grátis",
        license: "MIT"
      },
      {
        name: "Motion Graphics (Barty-Bart)",
        type: "Skill",
        url: "https://github.com/Barty-Bart/motion-graphics",
        description: "Conjunto de skills de motion graphics otimizadas para Claude Code e Codex.",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "Motion Graphics Skill (mattypark)",
        type: "Skill",
        url: "https://github.com/mattypark/Motion-graphics-skill",
        description: "Skill para planejar, animar, legendar e aplicar sound design em vídeos completos renderizados localmente sem After Effects.",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "MotionClone",
        type: "Repositório",
        url: "https://github.com/LPengYang/MotionClone",
        description: "Implementação oficial (ICLR 2025) para clonar o movimento de um vídeo de referência e transferi-lo para novas gerações de vídeo sem treino prévio.",
        price: "Grátis",
        license: "Open Source"
      },
      {
        name: "HyperFrames (HeyGen)",
        type: "Repositório",
        url: "https://github.com/heygen-com/hyperframes",
        description: "Editor de vídeo IA onde você escreve HTML/CSS/JS e renderiza MP4, com integração nativa para Claude Code, Codex e Studio App.",
        price: "Grátis (App com plano free)",
        license: "Apache 2.0"
      },
      {
        name: "Awesome Claude Video Skills",
        type: "Documentação",
        url: "https://github.com/zhuyansen/awesome-claude-video-skills",
        description: "Catálogo com mais de 180 repositórios e skills de vídeo para agentes de código, categorizados por tipo e nota de segurança.",
        price: "Grátis",
        license: "Open Source"
      }
    ],
    intro: "<p>Em vez de instalar repositórios soltos, o segredo para produzir vídeos com agentes de código é montar uma esteira em <strong>5 camadas</strong>: captura (<code>yt-dlp</code> + <code>Whisper</code>), edição bruta (<code>FFmpeg Skills</code>), empacotamento para redes sociais (<code>Ghost Editor</code> / <code>Claude Shorts</code>), animação programática (<code>HyperFrames</code> / <code>Motion Skills</code> / <code>Three.js</code>) e transferência de movimento (<code>MotionClone</code>).</p><p>Abaixo está o passo a passo prático para conectar todos esses repositórios diretamente no seu terminal.</p>",
    steps: [
      {
        title: "Monte a base de captura e transcrição local (yt-dlp + Whisper)",
        body: "<p>Antes de editar ou animar, você precisa baixar referências e B-rolls limpos e gerar transcrições com timestamp exato por palavra para o agente saber onde cortar.</p>",
        code: "# 1. Baixar vídeo de referência em MP4 (máxima qualidade)\nyt-dlp -f \"bv*+ba/b\" --merge-output-format mp4 \"URL_DO_VIDEO\" -o \"raw/take.mp4\"\n\n# 2. Transcrever localmente com timestamps em JSON e SRT\nwhisper raw/take.mp4 --model medium --language Portuguese --output_format all --output_dir transcript/",
        codeLabel: "Terminal",
        tip: "O arquivo .json gerado pelo Whisper entrega o tempo exato de cada palavra — essencial para legendas dinâmicas estilo TikTok/Reels e cortes precisos."
      },
      {
        title: "Dê superpoderes de edição local ao agente com FFmpeg Skills",
        body: "<p>Com <code>kajisho5/ffmpeg-skill</code> (42 ferramentas via MCP) ou <code>ychoi-kr/claude-ffmpeg-skill</code>, o Claude Code corta silêncios, normaliza áudio (-14 LUFS) e converte 16:9 para 9:16 direto na sua máquina, sem nuvem e sem API paga.</p>",
        code: "# Instalar o servidor MCP / Skill de FFmpeg\nnpx skills add kajisho5/ffmpeg-skill\n\n# Exemplo de comando que o agente executa nos bastidores:\nffmpeg -i raw/take.mp4 -af \"loudnorm=I=-14:TP=-1.5:LRA=11\" -vf \"crop=ih*9/16:ih\" out/reel_9x16.mp4",
        codeLabel: "Terminal",
        tip: "Peça ao agente para gerar primeiro um proxy em 720p para validar o ritmo dos cortes antes de renderizar o arquivo final em 4K."
      },
      {
        title: "Transforme takes brutos em Reels ou Shorts prontos (Ghost Editor & Claude Shorts)",
        body: "<p>Se você gravou um talking-head com vários erros de fala, o <code>ghost-editor</code> descarta as tentativas ruins e aplica até 19 estilos prontos (Kinetic doc, Clean OS, Swiss Grid). Para podcasts ou vídeos longos, o <code>claude-shorts</code> pontua os melhores ganchos e renderiza em Remotion.</p>",
        code: "# Instalar Ghost Editor no Claude Code\ngit clone https://github.com/kurbaitaev/ghost-editor ~/.claude/skills/ghost-editor\n\n# Ou instalar Claude Shorts para cortes de vídeo longo\ngit clone https://github.com/AgriciDaniel/claude-shorts ~/.claude/skills/claude-shorts",
        codeLabel: "Terminal",
        tip: "No Ghost Editor, sempre revise a página de aprovação de cortes (frame por frame) antes de liberar o render final com B-rolls e sound design."
      },
      {
        title: "Gere Motion Graphics em código sem abrir o After Effects",
        body: "<p>Para tipografia cinética, gráficos animados, mapas estilo Vox e lower thirds transparentes, instale pacotes específicos do <code>iart-ai/motion-skills</code> ou use o <code>heygen-com/hyperframes</code> (HTML/CSS direto para MP4).</p>",
        code: "# Instalar HyperFrames (HTML-to-MP4) no seu agente\nnpx skills add heygen-com/hyperframes\n\n# Instalar pacotes específicos de Motion Skills\nnpx skills add iart-ai/motion-skills\nnpx skills add iart-ai/kinetic-typography-skills\nnpx skills add iart-ai/map-animation-skills",
        codeLabel: "Terminal",
        tip: "As skills da iart.ai usam um loop 'renderiza frame → tira screenshot → verifica', garantindo que o texto não vaze da safe area do Reels."
      },
      {
        title: "Adicione 3D determinístico (Three.js) e clonagem de movimento (MotionClone)",
        body: "<p>Quer cenas 3D em WebGL/WebGPU ou replicar exatamente o movimento de câmera de uma referência? Use os pacotes de Three.js para elementos 3D em código e o <code>MotionClone</code> (GPU recomendada) para transferir movimento em vídeos gerados por IA.</p>",
        code: "# Instalar 24 skills determinísticas de Three.js\nnpx skills add Impertio-Studio/Three.js-Claude-Skill-Package\n\n# Clonar o MotionClone (ambiente Python + PyTorch/GPU)\ngit clone https://github.com/LPengYang/MotionClone\ncd MotionClone && pip install -r requirements.txt",
        codeLabel: "Terminal",
        tip: "Use o zhuyansen/awesome-claude-video-skills sempre que quiser descobrir novas skills — ele já classifica os repositórios por nota de segurança antes de você instalar."
      }
    ],
    library: {
      title: "Mapa Rápido dos 14 Repositórios por Função",
      description: "Todos os links apontam direto para o repositório oficial no GitHub (duplicata do MotionClone removida e buscas de FFmpeg resolvidas).",
      items: [
        {
          name: "Captura & Transcrição",
          badge: "Camada 1",
          description: "yt-dlp (download de vídeo/áudio) + OpenAI Whisper (transcrição local com timestamps).",
          link: "https://github.com/yt-dlp/yt-dlp"
        },
        {
          name: "Edição Local via FFmpeg",
          badge: "Camada 2",
          description: "kajisho5/ffmpeg-skill (42 ferramentas MCP) + ychoi-kr/claude-ffmpeg-skill.",
          link: "https://github.com/kajisho5/ffmpeg-skill"
        },
        {
          name: "Reels & Shorts Automáticos",
          badge: "Camada 3",
          description: "Ghost Editor (19 estilos de Reel) + Claude Shorts (long-to-short em Remotion).",
          link: "https://github.com/kurbaitaev/ghost-editor"
        },
        {
          name: "Motion Graphics em Código",
          badge: "Camada 4",
          description: "HyperFrames, iart-ai/motion-skills (56 skills), Barty-Bart/motion-graphics e mattypark/Motion-graphics-skill.",
          link: "https://github.com/iart-ai/motion-skills"
        },
        {
          name: "3D WebGL & Motion Transfer",
          badge: "Camada 5",
          description: "Three.js Skills, Three.js Claude Skill Package (24 skills) e MotionClone (ICLR 2025).",
          link: "https://github.com/LPengYang/MotionClone"
        },
        {
          name: "Diretório Curado de Segurança",
          badge: "Radar",
          description: "awesome-claude-video-skills (+180 repositórios categorizados e auditados).",
          link: "https://github.com/zhuyansen/awesome-claude-video-skills"
        }
      ]
    },
    prompts: [
      {
        title: "1. Cortar take bruto e transformar em Reel (Ghost Editor + Whisper)",
        description: "Ideal para transformar gravações com vários erros de fala em um Reel limpo e legendado.",
        text: "Analise o vídeo em raw/take.mp4 usando o Whisper para identificar repetições e erros de fala. Descarte as tentativas ruins mantendo apenas a melhor entrega de cada frase, faça o reframe para 9:16 (1080x1920), normalize o áudio para -14 LUFS e aplique legendas dinâmicas no estilo Kinetic doc respeitando as safe areas do Instagram Reels."
      },
      {
        title: "2. Criar cena de Motion Graphics em HTML/MP4 (HyperFrames)",
        description: "Gera cards animados com easing exponencial e verificação de frame.",
        text: "Usando a skill HyperFrames, crie uma animação de 10 segundos em 1080x1920 a 60fps mostrando 3 métricas de crescimento em cards glassmorphism escuros. Use easing exponencial na entrada, stagger de 120ms entre os cards, renderize um frame de teste aos 3s para verificar alinhamento e exporte o MP4 final."
      },
      {
        title: "3. Extrair melhores momentos de podcast (Claude Shorts + FFmpeg)",
        description: "Seleciona ganchos fortes e exporta cortes verticais centralizados.",
        text: "Transcreva podcast_ep12.mp4 com Whisper, pontue os 3 trechos com maior potencial de retenção (gancho forte nos primeiros 3 segundos), corte cada clipe exatamente nos limites de frase sem cortar palavras, adicione crop vertical centralizado no falante e exporte os 3 arquivos prontos em exports/."
      }
    ],
    checklist: [
      "FFmpeg, Python e Node.js instalados e acessíveis no PATH do terminal",
      "Teste rápido do yt-dlp + whisper gerando um .srt e .json válidos",
      "Pelo menos 1 skill de edição (ffmpeg-skill ou ghost-editor) instalada em ~/.claude/skills/",
      "Pelo menos 1 skill de motion em código (hyperframes ou motion-skills) testada com render de 1 frame",
      "Pasta de saída (exports/) configurada com verificação de safe area para 9:16"
    ],
    tags: ["Claude Code", "Skills", "FFmpeg", "Whisper", "yt-dlp", "HyperFrames", "Ghost Editor", "Three.js", "MotionClone", "Open Source"]
  },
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
