# PREPARAÇÃO — Site Experiência "Bake Doce Café"

> Documento de preparação completo para o site interativo da **Bake Doce Café** (Castro/PR).
> Nível de ambição: **Awwwards** — o site não apresenta a marca, ele **faz o visitante sentir o cookie abrindo**.
> Todo o conteúdo do site será em **português brasileiro (PT-BR)**.

---

## 1. A Marca

### 1.1 Quem é a Bake
| Item | Informação |
|---|---|
| Nome | Bake — Doces e Cafés |
| Instagram | [@bake.docecafe](https://instagram.com/bake.docecafe) (3.336 seguidores, 332 posts) |
| Título | 🏆 **1ª loja de cookies de Castro – PR** |
| Endereço | Rua Javert Madureira, 627 – Vila Rio Branco, Castro/PR |
| Horário | Seg a sex 13h00–18h00 · Sáb 13h30–18h00 |
| Cardápio online | [bake-doce-cafe1.goomer.app](https://bake-doce-cafe1.goomer.app) |
| Diferenciais | Espaço aconchegante; cafés especiais; espaço para reuniões/apresentações com TV |

### 1.2 O que ela vende (visto no Instagram)
- **Cookies recheados** (carro-chefe): Kinder Bueno, Ninho com Nutella, chocolate ao leite…
- **Brownies e barras** (chocolate intenso, cobertura crocante)
- **Tortas e cheesecakes** em fatia (servidas com café)
- **Marmitinhas doces** (tiramisù, ninho com chocolate)
- **Bento cakes** ("I ♥ YOU") e kits presente
- **Mini cookies em saquinhos** (edições temáticas coloridas)
- **Salgados** (pão de queijo) e **cafés especiais** (copo branco com logo)

### 1.3 Identidade visual existente
- **Logo:** script manuscrito dourado "Bake" com florão — elegante, artesanal, quente.
- **Loja:** parede **marrom chocolate** com **neon amarelo** do logo — assinatura visual fortíssima (aparece em várias fotos).
- **Embalagens:** kraft com adesivo marrom, copos brancos minimalistas.
- **Sensação geral:** aconchego + indulgência + artesanal premium. "Chocolate e ouro".

---

## 2. Inspiração analisada — bernicebakery.com (explorado via browser)

O que o site da Bernice faz e **o que vamos absorver**:

| Técnica observada | Como funciona lá | Como adaptamos para a Bake |
|---|---|---|
| **Transição de entrada em arco** | Ao carregar/navegar, a página é revelada por uma máscara com **borda superior curva** que sobe como uma cortina | Nossa transição-assinatura: cortina curva **cor chocolate** que sobe revelando o fundo branco (curva = boca de forno / mordida) |
| **Hero tipográfico gigante** | Foto full-bleed + display font enorme em creme ("A BAKING LOVE AFFAIR") | Usamos tipografia gigante sobre a sequência do cookie (ver Ato 1) |
| **Badge circular girando** | Selo rosa "INDULGE" com texto rotacionando, flutuando sobre o hero | Selo dourado girando "PEÇA AGORA • CARDÁPIO •" linkando para o Goomer |
| **Seção pinada com marquee diagonal** | "BESTSELLERS" repetido em diagonal, alternando texto preenchido/contorno, avança com o scroll enquanto a seção fica fixa | "OS QUERIDINHOS" em marquee diagonal chocolate/contorno atrás dos cards de cookies |
| **Cards em arco (arch)** | Produtos em molduras de arco romano | Molduras em arco para os cookies — remete a porta de forno |
| **Botões pill + stepper** | Botões cápsula rosa "ADD TO CART", stepper −/+ | Botões cápsula dourado/chocolate "QUERO ESSE" |
| **Texto em curva** | "CELEBRATE WITH..." desenhado em arco ao redor de foto de bolo | "FEITO À MÃO" em arco ao redor do cookie hero da seção cardápio |
| **Doodles desenhados à mão** | Ilustração de fatia de bolo em traço preto | Doodles de cookie, xícara fumegante, gotas de chocolate — traço dourado fino |
| **Carrossel de imprensa/prova social** | Cards arredondados escuros com logos | Cards com avaliações do Google/depoimentos + selo "1ª de Castro" |
| **Footer-monumento** | Bloco azul petróleo com wordmark "BERNICE" ocupando a largura inteira | Bloco chocolate com o script "Bake" gigante em dourado (efeito neon sutil) |
| **Scroll suavizado** | Rolagem com inércia (scroll-jacking elegante) | Lenis + GSAP ScrollTrigger em tudo |

**Tom geral da Bernice:** cru, divertido, tipografia pesada. **Tom da Bake:** mesmo nível de ousadia, porém **mais quente e dourado** — indulgente, não infantil.

---

## 3. Conceito Criativo — "O Cookie que se Abre"

> **Big idea:** o site inteiro é o gesto de **partir um cookie ao meio**.
> O visitante chega, o cookie está inteiro. Ao rolar, ele **se parte em câmera lenta**, o recheio estica,
> as metades saem de cena — e o que sobra é a Bake: branca, limpa, dourada, com tudo o que ela faz.
> A rolagem é a mordida.

Narrativa em atos (uma landing page única, com rolagem cinematográfica):

```
LOADER  →  ATO 1            →  ATO 2      →  ATO 3         →  ATO 4     →  ATO 5      →  ATO 6        →  FOOTER
"forno"    cookie se abrindo   manifesto     os queridinhos   cardápio    o espaço     visite a Bake    monumento
(branco)   (192 frames/scroll) (tipográfico) (marquee+cards)  (categorias) (chocolate)  (mapa+horários)  (chocolate)
```

---

## 4. A sequência `cookie-movie` (peça central) — especificação técnica

### 4.1 O material (auditado)
| Propriedade | Valor |
|---|---|
| Frames | **192** (`00000` → `00191`), JPG |
| Resolução | 1280×720 (16:9) |
| Peso total | ~9,9 MB (~52 KB/frame) |
| Conteúdo | Frame 0: cookie inteiro com barra de Kinder Bueno, fundo branco → ~frame 95: cookie partido ao meio, recheio cremoso à mostra → ~frame 160: metades se afastam com recheio esticando em fios → frames finais: metades saem do quadro e o **quadro termina 100% branco** |

**O final branco é um presente:** a sequência termina exatamente na cor do fundo da página → transição invisível do "filme" para o conteúdo. Não há corte; o cookie "vira" o site.

### 4.2 Implementação (padrão Apple AirPods, via canvas)
- `<canvas>` full-viewport, **fundo da página `#FFFFFF`** (exigência: frames se fundem sem emenda).
- Seção hero pinada por **~350–400vh** (GSAP `ScrollTrigger`, `pin: true`, `scrub: 0.5–1`).
- Mapeamento: `frame = Math.round(progress × 191)`; desenhar com matemática de `cover` (crop central — o cookie fica centralizado, seguro para telas verticais).
- **Pré-processamento dos frames (antes do código):**
  1. Renomear para `/public/cookie/frame-000.webp … frame-191.webp`;
  2. Converter para **WebP q~72** (meta: cair de 9,9 MB para ~5–6 MB) mantendo JPG como fallback;
  3. Gerar versão mobile **960×540** (meta: ~3 MB no celular);
  4. Frame 0 também exportado como poster otimizado (LCP).
- **Preload:** frame 0 carrega imediato (imagem prioritária = LCP); os demais carregam em lote durante o loader com progresso real (`imagens carregadas / 192`). Início da rolagem liberado a partir de ~40 frames carregados (carregamento continua em background).
- **Reduced motion / fallback:** com `prefers-reduced-motion`, sem sequência — poster do frame 95 (cookie partido) + fade elegante. Em conexões lentas, mesma coisa.

### 4.3 Camadas sobre a sequência (o que faz virar experiência)
| Progresso do scroll | O que acontece |
|---|---|
| 0% (cookie inteiro) | Título gigante chocolate por trás/na frente do cookie: **"A 1ª LOJA DE COOKIES DE CASTRO"** + script dourado "Bake" no topo; indicador "role para partir" com seta animada |
| 10–40% (começa a rachar) | O título **se parte junto**: metade esquerda das palavras desliza para a esquerda, metade direita para a direita (SplitText, sincronizado com o scrub) |
| 40–75% (recheio esticando) | Palavras-sensação sobem em paralaxe pelos cantos: *"crocante por fora"*, *"cremoso por dentro"*, *"feito à mão"* — cada uma com leve rotação, estilo etiqueta |
| 75–95% (metades saindo) | Tela vai limpando; sobe o selo circular girando **"PEÇA AGORA • CARDÁPIO •"** |
| 100% (quadro branco) | O branco do último frame **é** o fundo do Ato 2 — o manifesto entra sem transição perceptível |

---

## 5. Direção de Arte

### 5.1 Paleta (extraída das fotos da marca)
| Cor | Hex | Uso |
|---|---|---|
| Branco puro | `#FFFFFF` | Fundo do hero (obrigatório p/ frames) e base geral |
| Creme baunilha | `#FAF5EE` | Fundos de seções claras alternadas |
| Chocolate escuro | `#3B2A1E` | Tipografia principal, seções escuras, footer |
| Chocolate médio | `#5C4230` | Textos secundários, bordas |
| Dourado Bake | `#D9A94E` | Acentos, CTAs, script do logo, detalhes |
| Amarelo neon | `#F5C842` | Efeito neon (seção "O Espaço"), hovers |
| Caramelo | `#B67B3D` | Gradientes quentes, tags |
| Recheio ninho | `#F2E3C4` | Cards, pills, fundos de destaque |

Regra: **claro → claro → claro → ESCURO (choque) → claro → ESCURO (footer)**. A seção escura reproduz a parede da loja (chocolate + neon).

### 5.2 Tipografia (Google Fonts, com alternativas)
| Papel | Fonte | Justificativa |
|---|---|---|
| Display (títulos gigantes) | **Bricolage Grotesque** (Black/ExtraBold) — alt.: Archivo Expanded | Pesada e expressiva como a da Bernice, mas com calor |
| Script (assinatura "Bake") | **Grand Hotel** — alt.: Yellowtail | Mais próxima do script do logo/neon real da marca |
| Corpo/UI | **Figtree** — alt.: Hanken Grotesk | Limpa, arredondada, excelente legibilidade |

Escala: títulos de seção em `clamp(3rem, 10vw, 9rem)`; uso agressivo de maiúsculas no display; script dourado somente como acento (nunca em parágrafos).

### 5.3 Vocabulário visual
- **Arcos** (molduras de produto, botões, máscaras de transição) = porta de forno + mordida.
- **Doodles dourados** traço fino (cookie, xícara com vapor, gotas) espalhados como confeitos.
- **Fotos reais do Instagram** (mãos partindo cookie, neon da parede, marmitinhas) — nada de banco de imagem.
- Cantos generosamente arredondados (`24–48px`); sombras suaves e quentes (tom chocolate, nunca cinza).

---

## 6. Estrutura do site — seção por seção (com copy em PT-BR)

### Loader — "Pré-aquecendo o forno"
- Fundo branco; script "Bake" dourado se desenhando (stroke-dashoffset via GSAP DrawSVG-like).
- Contador de % real do preload dos frames + microcopy rotativo: *"pré-aquecendo o forno…"*, *"derretendo o chocolate…"*, *"quase saindo…"*.
- Saída: cortina curva chocolate sobe (transição-assinatura, estilo Bernice) revelando o Ato 1.

### Ato 1 — Hero "O Cookie" (pinado, 192 frames)
- Especificado na seção 4. É o cartão de visita do site inteiro.

### Ato 2 — Manifesto
- Fundo branco→creme. Tipografia gigante chocolate revelada palavra a palavra no scroll (SplitText + stagger):
  > **"Cookies com casquinha crocante, coração cremoso e recheios de verdade. Assados todos os dias em Castro, servidos com café de gente que entende."**
- Palavras-chave (*crocante*, *cremoso*, *café*) trocam para dourado ao entrar; doodles orbitam em paralaxe.
- Selo circular girando fixo no canto: "PEÇA AGORA • CARDÁPIO ↗" (link Goomer).

### Ato 3 — Os Queridinhos (pinado, marquee diagonal)
- Marquee diagonal atrás: **"OS QUERIDINHOS ★ OS QUERIDINHOS"** alternando preenchido/contorno (chocolate sobre creme), avançando com o scroll — referência direta da Bernice.
- 3–5 cards em **moldura de arco**: Cookie Kinder Bueno, Cookie Ninho com Nutella, Brownie, Cheesecake, Marmitinha.
- Card: foto, nome, descrição de uma linha, tag ("o mais pedido", "vem quente"). Hover: cookie inclina 6°, **farelos explodem** (partículas canvas/three.js), sombra aprofunda.
- CTA pill dourado: **"VER CARDÁPIO COMPLETO ↗"** (Goomer).

### Ato 4 — O Cardápio (categorias interativas)
- Título em curva: "FEITO À MÃO, TODO DIA" em arco sobre foto central.
- Lista vertical grande de categorias: **Cookies Recheados / Brownies & Barras / Tortas & Fatias / Marmitinhas / Cafés Especiais / Salgados**.
- Interação clássica de Awwwards: hover numa categoria → foto correspondente segue o cursor (image-trail suave com `quickTo`); a categoria ativa ganha contorno dourado e as demais reduzem opacidade.
- Cada linha abre o Goomer (por ora — e-commerce próprio é fase futura).

### Ato 5 — O Espaço (a seção escura, o "uau" do meio)
- **Transição por cortina curva**: o creme sobe e revela fundo **chocolate `#3B2A1E`**, reproduzindo a parede da loja.
- O script **"Bake" em neon amarelo** acende com flicker realista (CSS glow em camadas + leve blur animado; opcional three.js/R3F com bloom para o brilho respirar).
- Copy:
  > **"Um lugar pra ficar."**
  > "Café especial, cookie saindo do forno e um espaço pensado pra receber bem — inclusive suas reuniões e apresentações, com TV disponível. Trabalho e um bom café se dão muito bem por aqui."
- Fotos do ambiente em cards com paralaxe; vapor animado subindo de uma xícara (SVG + turbulence).
- Horários em pill destacada: *Seg–Sex 13h–18h · Sáb 13h30–18h*.

### Ato 6 — Prova social + Visita
- Contadores animados: **332 posts · 3.336 seguidores · 🏆 1ª loja de cookies de Castro**.
- Carrossel de cards arredondados com depoimentos (Google/Instagram) — arrastável (Draggable/inertia).
- Grid de 6 fotos do Instagram com hover zoom + link para @bake.docecafe.
- Bloco "Vem provar": mapa estilizado (tons creme/chocolate), endereço completo, botões: **WhatsApp · Instagram · Como chegar · Cardápio**.

### Footer — Monumento
- Bloco chocolate com **"Bake"** script dourado ocupando a largura inteira (entra com clip-path reveal ao rolar), brilho neon sutil.
- Colunas: navegação âncora, endereço + horários, redes, cardápio.
- Linha final: "© 2026 Bake Doce Café — Castro/PR · Feito com manteiga e carinho".

---

## 7. Catálogo de micro-interações (o tempero fino)

| # | Interação | Onde | Técnica |
|---|---|---|---|
| 1 | Cortina curva de transição (assinatura) | Loader→Hero, seções claro↔escuro | SVG path morph + GSAP |
| 2 | Cursor customizado: ponto dourado → cookie ao pairar em links | Global (desktop) | `quickTo` + blend-mode |
| 3 | Botões magnéticos (atraem o cursor) | Todos os CTAs | GSAP + getBoundingClientRect |
| 4 | Selo circular com texto girando (pausa no hover) | Hero, Ato 2 | SVG `<textPath>` + rotação |
| 5 | Explosão de farelos no hover/clique | Cards de cookies | Partículas canvas (ou three.js points) |
| 6 | Split de título acompanhando o cookie partindo | Ato 1 | SplitText + scrub |
| 7 | Marquee diagonal preenchido/contorno | Ato 3 | GSAP + `-webkit-text-stroke` |
| 8 | Image-trail seguindo o cursor nas categorias | Ato 4 | `quickTo` + lerp |
| 9 | Neon acendendo com flicker | Ato 5 | CSS glow em camadas + GSAP timeline |
| 10 | Vapor de café | Ato 5 | SVG `feTurbulence` animado |
| 11 | Contadores subindo ao entrar na viewport | Ato 6 | GSAP + ScrollTrigger `once` |
| 12 | Paralaxe sutil em todas as fotos (`yPercent ±10`) | Global | ScrollTrigger scrub |
| 13 | Nav pill que encolhe ao rolar e muda de cor sobre seção escura | Global | ScrollTrigger + toggleClass |
| 14 | Reveal de imagens por clip-path em arco | Fotos de seção | `clip-path` + GSAP |

**Uso de three.js (progressivo, nunca bloqueante):** partículas de farelos/gotas de chocolate reagindo à velocidade do scroll (fundo dos Atos 3–4) e bloom do neon no Ato 5. Se o dispositivo for fraco (checagem de GPU/`deviceMemory`), degrada para versões CSS — o site funciona 100% sem WebGL.

---

## 8. Stack técnica

| Camada | Escolha | Observação |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript) | Mesmo padrão dos outros projetos (Sabor Mineiro, Haderach) |
| Estilo | Tailwind CSS v4 + CSS vars da paleta | Tokens de cor/tipo centralizados |
| Animação | **GSAP** (ScrollTrigger, SplitText*, Draggable) + `@gsap/react` | *SplitText agora é gratuito no GSAP 3.13+ |
| Scroll suave | **Lenis** | Integrado ao ticker do GSAP |
| 3D/partículas | **three.js / React Three Fiber + drei** (progressivo) | Só farelos + bloom do neon; lazy-loaded |
| Conteúdo | `content/site.ts` (todos os textos PT-BR centralizados) | Padrão que já usamos no Haderach |
| Imagens | `next/image` + frames pré-processados (WebP) | Pipeline da seção 4.2 |
| Deploy | Vercel | Domínio sugerido: `bakedocecafe.com.br` |
| Backend | **Nenhum** | Site institucional; pedidos via Goomer/WhatsApp |

**Gotcha conhecido (do projeto Doce do Bem):** GSAP + React StrictMode + `transition-all` do Tailwind conflitam — usar `gsap.context()`/`useGSAP` e nunca `transition-all` em elementos animados por GSAP.

---

## 9. Performance, acessibilidade e SEO

### Performance (metas)
- **LCP < 2,5s** — frame 0 como imagem prioritária; frames restantes carregam depois do first paint.
- **CLS = 0** — canvas e seções com dimensões reservadas.
- JS inicial < 250 KB gz; three.js só via `dynamic import` quando o Ato 3 se aproxima.
- Frames: WebP, versão mobile 960×540, cache imutável.
- Fontes com `font-display: swap` e subset latino.

### Acessibilidade
- `prefers-reduced-motion`: desliga sequência, marquees e partículas; conteúdo permanece completo.
- Contraste AA garantido (chocolate `#3B2A1E` sobre branco/creme passa folgado; dourado nunca em texto pequeno sobre branco).
- Navegação por teclado + focus rings dourados; `alt` descritivo em todas as fotos; HTML semântico por seção.

### SEO local
- Title: **"Bake Doce Café — A 1ª loja de cookies de Castro/PR"**.
- JSON-LD `Bakery` (endereço, horários, Instagram, cardápio), OG image com o cookie partido.
- Palavras: *cookies Castro PR, cafeteria Castro, doces Castro, cookie recheado*.

---

## 10. Fases de construção

| Fase | Entrega | Conteúdo |
|---|---|---|
| **F0** | Fundação | Next 16 + Tailwind + GSAP + Lenis configurados; tokens de cor/tipo; `content/site.ts` |
| **F1** | Pipeline dos frames | Script de renomeio/conversão WebP/resize; preloader com % real; canvas base |
| **F2** | Ato 1 completo | Sequência scrubada + títulos que se partem + selo girando; fallback reduced-motion |
| **F3** | Atos 2–4 | Manifesto, Queridinhos (marquee + cards arco), Cardápio (image-trail) |
| **F4** | Ato 5–6 + Footer | Seção escura com neon, prova social, mapa, footer monumento |
| **F5** | Tempero | Cursor, magnéticos, farelos, partículas three.js, transições de cortina |
| **F6** | Qualidade | Perf/A11y/SEO, mobile fino, cross-browser |
| **F7** | Lançamento | Vercel + domínio + OG + Search Console |

---

## 11. Pendências com o cliente (não bloqueiam F0–F2)

1. **Fotos em alta** dos produtos e do espaço (as do Instagram servem de placeholder).
2. **Logo vetorizado** (SVG do script "Bake") — essencial para loader e footer.
3. **Número de WhatsApp** para o botão de pedido.
4. Confirmação do **cardápio/nomes oficiais** dos queridinhos (e preços, se quiserem exibir).
5. Domínio desejado (`bakedocecafe.com.br`?).
6. Depoimentos reais de clientes (ou autorização para usar avaliações do Google).

---

*Preparado em 01/07/2026 · Pesquisa: frames auditados localmente + bernicebakery.com explorado ao vivo (transições, marquee pinado, cards em arco, footer monumento) + identidade visual levantada do Instagram @bake.docecafe.*
