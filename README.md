<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/logos/ara-institutional-linen.svg">
    <img src="public/brand/logos/ara-institutional-forest.svg" alt="ARÁ, Exclusive Boutique Hotel. Um lugar fora do tempo." width="300">
  </picture>
</p>

<p align="center"><b>Português</b> · <a href="README.en.md">English</a></p>

<p align="center"><img src="public/images/hero/hero-01-landscape.jpg" alt="Vista aérea das falésias ao entardecer, com os pavilhões do ARÁ entre a vegetação, sobre o mar." width="100%"></p>

# ARÁ: identidade e site de um hotel boutique

O ARÁ é um hotel boutique **fictício** no alto de uma falésia do litoral nordestino. Este repositório reúne todo o trabalho de construção da marca e do site: da escolha do símbolo à biblioteca de fotos, dos ícones aos textos de cada página.

O projeto tem dois objetivos:

1. **Portfólio:** mostrar o processo completo, com as decisões e o porquê de cada uma.
2. **Base comercial reutilizável:** o site é pensado para ser adaptado a um hotel real. Nenhum dado do negócio (endereço, telefone, preços, capacidade) é inventado: tudo vem de campos de configuração.

> **Situação:** marca e conteúdo concluídos. O site em Next.js está em construção: a fundação (7.1), a Início (7.2), as páginas internas (7.3) e os formulários de reserva e contato (7.4) e SEO, acessibilidade e desempenho (7.5) estão prontos. Falta a publicação (7.6).

---

## Sumário

- [Stack tecnológica](#stack-tecnológica)
- [Método](#método)
- [Fases do projeto](#fases-do-projeto)
  - [1. Conceito e símbolo](#1-conceito-e-símbolo)
  - [2. Sistema de marca](#2-sistema-de-marca)
  - [3. Padrões e elementos gráficos](#3-padrões-e-elementos-gráficos)
  - [4. Ícones](#4-ícones)
  - [5. Fotografia](#5-fotografia)
  - [6. Mapa do site e textos](#6-mapa-do-site-e-textos)
  - [7. Site](#7-site)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Como rodar o site](#como-rodar-o-site)
- [Como gerar os arquivos de marca](#como-gerar-os-arquivos-de-marca)
- [Créditos](#créditos)
- [Autoria](#autoria)

---

## Stack tecnológica

| Camada | Tecnologia | Uso no projeto | Situação |
|---|---|---|---|
| Geração de marca | [Node.js](https://nodejs.org/) | Scripts que geram logotipos, padrões e ícones | Em uso |
| Vetorização de texto | [opentype.js](https://github.com/opentypejs/opentype.js) | Converte o nome e o slogan em contornos SVG | Em uso |
| Imagens | [sharp](https://sharp.pixelplumbing.com/) | Exporta PNG, favicons e prévias; no site, converte as imagens de compartilhamento para JPEG | Em uso |
| Fontes | [Fontsource](https://fontsource.org/) | Cormorant Garamond e Manrope como pacotes npm | Em uso |
| Gráficos | SVG | Logotipos, padrões, ícones e sprite, com `currentColor` | Em uso |
| Fotografia | Midjourney, Google Gemini | Geração das imagens a partir do guia de fotografia | Em uso |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Cache Components) | Site, com páginas pré-renderizadas | Em uso |
| Linguagem | [TypeScript](https://www.typescriptlang.org/) | Todo o código do site | Em uso |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com/) | Cores, fontes e espaçamentos da marca como tokens do tema | Em uso |
| Idiomas | [next-intl](https://next-intl.dev/) | Rotas por idioma (português na raiz) e textos fora dos componentes | Em uso |
| Validação | [Zod](https://zod.dev/) | Confere os dados do hotel e o que chega pelos formulários | Em uso |
| Testes | [Vitest](https://vitest.dev/) | Testes da configuração, dos links, da validação dos formulários e da lista de fotos | Em uso |
| Qualidade | [ESLint](https://eslint.org/) | Regras do Next.js e de acessibilidade | Em uso |
| Formulários | Server Actions + `useActionState` (React 19), [Resend](https://resend.com/) | Pedido de reserva e contato enviados por e-mail, sem biblioteca de formulário | Em uso |
| Compartilhamento | `next/og` | Uma imagem de compartilhamento por página, gerada no build com foto, título e logotipo | Em uso |
| Auditoria | [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse](https://developer.chrome.com/docs/lighthouse) | Acessibilidade e desempenho conferidos no build de produção (ferramentas de verificação, fora do projeto) | Em uso |
| Hospedagem | [Vercel](https://vercel.com/) | Publicação e prévias por commit | Planejado |

Esta tabela é atualizada a cada nova funcionalidade do site.

---

## Método

**Marca primeiro, código depois.** Um site de hotel vende pela imagem: se a identidade, as fotos e os textos não estiverem resolvidos, o código só embala um rascunho. Por isso nenhuma linha do site é escrita antes de todos os recursos de marca estarem prontos.

**Etapas com aprovação.** Cada fase começa com o objetivo, as decisões a tomar e os arquivos que vai gerar. Decisões de identidade (símbolo, cores, nome, tom) só avançam depois de aprovadas.

**Tudo gerado por script.** Logotipos, padrões e ícones não são desenhados à mão num editor: são gerados por scripts Node a partir de parâmetros. Mudar uma cor ou um traço é mudar uma linha e gerar de novo, e o resultado é sempre consistente.

**Nada inventado.** Dados que só o hotel real pode fornecer ficam marcados como `[CAMPO]` e vão para a configuração. Afirmações como "premiado" ou "sustentável" não entram sem fato por trás.

---

## Fases do projeto

### 1. Conceito e símbolo

**Ponto de partida:** um hotel pequeno, de arquitetura baixa e orgânica, que some na paisagem da falésia. A ideia central virou o slogan: **"Um lugar fora do tempo."**

Foram exploradas três direções de símbolo, cada uma em versão horizontal, vertical e só símbolo, sobre fundo claro e escuro ([`brand-exploration/concepts/`](brand-exploration/concepts/)):

| Conceito | Ideia |
|---|---|
| A · Horizonte | O sol se pondo sobre a linha do mar, com reflexos abaixo. |
| **B · Portal** ✓ | Um arco da arquitetura que emoldura o sol sobre o horizonte. |
| C · Monograma | Duas curvas de palha formam o A; o horizonte é a barra; o acento é uma folha. |

**Escolhido: Portal.** O arco é o elemento que liga tudo: está no logotipo, na arquitetura do hotel, nas fotos (enquadradas através de arcos), nos padrões e até nos ícones. Um símbolo que vira linguagem, não só assinatura.

#### A troca de nome: de ARUÁ para ARÁ

O projeto nasceu como **ARUÁ**, e os conceitos acima ainda mostram esse nome. Ao escrever a página sobre a origem do nome, a pesquisa mostrou dois problemas: Aruá é o nome de um povo indígena de Rondônia, com cerca de cem pessoas e uma língua ameaçada, e, como palavra comum, significa "bravio, arisco". Usar o nome de um povo pequeno numa marca de hotel de luxo seria apropriação, e não havia uma história honesta para contar.

O nome mudou para **ARÁ**, do tupi antigo *'ara*: dia, tempo, luz do dia. Um nome que significa "tempo" para "um lugar fora do tempo". O símbolo, as cores e o Á com acento continuaram. Como tudo é gerado por script, a troca foi mudar um parâmetro, ajustar o espaçamento entre as letras para o nome mais curto e gerar a marca de novo.

### 2. Sistema de marca

<p align="center"><img src="public/brand/logos/ara-horizontal-forest.svg" alt="Assinatura horizontal do ARÁ" width="360"></p>

**Tipografia**
- **Cormorant Garamond** no nome e nos títulos: serifa clássica, de desenho fino, que sugere calma.
- **Manrope** no descritor e nos textos de interface: sem serifa geométrica e legível em tamanho pequeno.

O descritor *EXCLUSIVE BOUTIQUE HOTEL* ficou em inglês, por decisão de posicionamento.

**Paleta**

| Cor | Hex | Papel |
|---|---|---|
| Forest | `#192A25` | Cor principal da assinatura, fundos escuros, texto |
| Linen | `#EDE9DF` | Fundos claros, assinatura sobre escuro |
| Sand | `#D8C9AF` | Fundos de apoio, o tom das paredes de cal |
| Clay | `#A58A68` | Destaques, o tom do cobogó e da terracota |
| Foliage | `#657C70` | Verde acinzentado da vegetação nativa |

**Peças geradas** ([`public/brand/`](public/brand/)): assinaturas horizontal, vertical, institucional (com o slogan) e só o nome; símbolo em quatro cores e uma versão reduzida redesenhada para tamanhos de 16 a 40 px; favicon que troca de cor com o tema claro ou escuro do sistema; ícones para iOS, Android e PWA. As regras de uso (área de proteção, tamanhos mínimos, o que não fazer) estão no [README da marca](public/brand/README.md).

### 3. Padrões e elementos gráficos

<p align="center">
  <img src="public/brand/patterns/preview-cobogo.png" alt="Padrão cobogó" width="23%">
  <img src="public/brand/patterns/preview-arcada.png" alt="Padrão arcada" width="23%">
  <img src="public/brand/patterns/preview-horizonte.png" alt="Padrão horizonte" width="23%">
  <img src="public/brand/patterns/preview-sol.png" alt="Padrão sol" width="23%">
</p>

Quatro padrões que se repetem sem emenda, todos tirados da arquitetura e da paisagem: **cobogó** (o elemento vazado típico do Nordeste), **arcada**, **horizonte** e **sol**. Junto deles, elementos de apoio para o site: divisória de seção, ornamento compacto, moldura em arco e uma máscara em arco para recortar fotos via CSS.

O sistema foi testado em aplicações (papelaria, aviso de porta, sinalização e cartão-chave) antes de seguir em frente.

### 4. Ícones

<p align="center"><img src="brand-exploration/previews/icons-preview.png" alt="Prévia do conjunto de ícones" width="100%"></p>

35 ícones próprios de interface e comodidades, em grade de 24 px e traço de 1,25, desenhados para conversar com o símbolo: o arco do Portal aparece em "vista para o mar" e "estacionamento", o meio sol no horizonte em "pôr do sol". Usam `currentColor`, então herdam a cor do texto sem precisar de versões por cor, e saem também num sprite SVG único. Detalhes no [README dos ícones](public/icons/README.md).

### 5. Fotografia

<p align="center">
  <img src="public/images/hero/hero-02-architecture.jpg" alt="Corredor de arcos aberto para o mar" width="49%">
  <img src="public/images/gastronomy/restaurant-dusk.jpg" alt="Restaurante sob pérgola de piaçava ao anoitecer" width="49%">
</p>

Como o hotel não existe, as fotos são **geradas por IA**. O desafio era fazer dezenas de imagens parecerem tiradas no mesmo lugar, pelo mesmo fotógrafo, na mesma semana. A solução foi um [guia de fotografia](docs/guia-de-fotografia.md) que funciona como direção de arte:

- **Uma "bíblia" do hotel:** implantação, arquitetura, materiais (cal, arenito, cumaru, cobogó, linho, piaçava), vegetação nativa (coqueiros, cajueiros, restinga) e como as pessoas aparecem (raras, pequenas, de costas).
- **Regras de luz, cor e enquadramento:** fim de tarde, mar verde-acinzentado e não azul piscina, aparência de filme de médio formato, um terço do quadro livre para o texto do site.
- **Comandos em blocos:** cada foto é `CENA + BASE + ESTILO`, de modo que só a cena muda e o resto garante a unidade.
- **Imagens âncora:** três fotos foram geradas e revisadas primeiro; as demais usam essas três como referência de estilo.
- **Lista de cenas com prioridade:** cada foto tem nome de arquivo, proporção, prioridade (P1 para a Home, P2 páginas internas, P3 complementos) e texto alternativo em português, pronto para o site.

Começou no Midjourney e passou para o Gemini; o guia tem os comandos adaptados para cada um.

### 6. Mapa do site e textos

Antes do código, [todo o conteúdo foi escrito](docs/mapa-do-site-e-textos.md): quais páginas existem, o que vai em cada seção e em que ordem, qual foto e qual texto.

- **Voz:** o ARÁ fala pouco e devagar. Frases curtas, concretas, sem exclamação nem urgência. Uma lista de palavras proibidas (paraíso, refúgio, inesquecível, luxo…) evita o clichê de site de resort.
- **Configuração em vez de invenção:** cada dado do negócio é um `[CAMPO]`. Seções que dependem do que o hotel oferece (spa, transfer, pet friendly) podem ser ligadas ou desligadas.
- **Reserva flexível:** se houver motor de reservas, o botão leva até ele; se não houver, o site mostra um formulário de pedido.
- **Cobertura conferida:** uma tabela cruza cada página com as fotos que ela usa, para saber o que falta gerar.

### 7. Site

O site é construído em subetapas, cada uma revisada antes da próxima: **7.1 fundação** ✓ · **7.2 Início** ✓ · **7.3 páginas internas** ✓ · **7.4 reserva** ✓ · **7.5 SEO, acessibilidade e desempenho** ✓ · 7.6 publicação.

**7.1 Fundação**

- **Tokens da marca no Tailwind:** as cores viram classes com o nome da marca (`bg-forest`, `text-linen`). Antes de definir os usos, o contraste de cada cor foi medido: Foliage (3,7:1) e Clay (2,7:1) não passam no mínimo de 4,5:1 para texto pequeno, então ganharam um tom de apoio próprio para texto (`ink-soft`, 7,7:1) e ficaram para detalhes.
- **Dados do hotel num só arquivo** (`src/config/hotel.ts`), validados com Zod: um e-mail ou WhatsApp em formato errado interrompe o build com a mensagem do campo. Campo vazio esconde o item no site, em vez de mostrar um dado inventado.
- **Idiomas com next-intl:** português na raiz (`/suites`) e os outros com prefixo (`/en/suites`). O idioma vem de `next/root-params`, a API nova do Next 16 para parâmetros do layout raiz. Ligar o inglês é acrescentar um idioma e um arquivo de textos.
- **Cabeçalho, menu e rodapé:** no celular, o menu abre em tela cheia com o `<dialog>` nativo (foco preso, tecla Esc e fundo escondido para leitores de tela, sem biblioteca), e o Reservar fica fixo no rodapé da tela. O botão Reservar decide sozinho para onde levar: o motor de reservas do hotel, se houver, ou o formulário de pedido.
- **Página 404 da marca** ("Este caminho não leva a lugar nenhum."), com status 404 de verdade. Com Cache Components, uma rota "pega-tudo" gerava uma casca vazia no build e respondia 200; a solução foi o `global-not-found` do Next.
- **Ícones da marca** pelo sprite SVG, e favicon que troca de cor com o tema do sistema.

**7.2 Início**

- **Sete seções, na ordem do mapa do site:** abertura, apresentação, suítes, experiências, gastronomia, localização e chamada final. Cada seção é um componente em `src/components/home/`; as peças que se repetem (título de seção, link com seta, foto) ficam em `src/components/ui/` para as páginas internas.
- **O arco como moldura:** as fotos das suítes e da apresentação são recortadas no formato das janelas dos pavilhões, só com CSS (`border-radius` num quadro mais alto que largo vira um semicírculo exato).
- **Abertura com três fotos em troca lenta**, com fade de 2,4 s. Movimento automático precisa de um jeito de parar (WCAG 2.2.2), então há um botão de pausa; quem pede menos movimento no sistema vê só a primeira foto, parada. Só a primeira foto carrega com prioridade; as outras esperam.
- **Foto que ainda não existe vira espaço reservado:** cinco fotos da Início ainda não foram produzidas. Em vez de cortar cards, o site mostra um bloco em Sand com o arco da marca. As fotos ficam listadas em `src/content/photos.ts`: quando uma ficar pronta, basta importá-la ali.
- **Dados que mudam o texto:** número de suítes, preço "a partir de" por categoria, cidade e distância até o aeroporto entram na configuração. Vazios, o texto se ajusta ("Cada suíte voltada para o mar ou para o jardim.") em vez de mostrar um número inventado.
- **No celular**, os cards de suíte viram uma faixa com rolagem lateral, com o próximo card aparecendo pela metade.

**7.3 Páginas internas**

- **Seis páginas:** Suítes, uma página por categoria (gerada a partir da configuração), Experiências, Gastronomia, O Hotel e Contato, cada uma com título e descrição próprios para buscadores.
- **A configuração descreve o hotel, o texto se ajusta:** área, hóspedes, cama, vista e banheira de cada suíte; comodidades e experiências que ligam e desligam; horários do restaurante, do café e do bar; transfer, estacionamento e políticas. A frase da banheira, por exemplo, só aparece na categoria que tem banheira, e cada pergunta frequente só aparece se tiver resposta.
- **Galeria só com fotos reais:** a galeria de cada suíte pula as fotos ainda não produzidas e some se sobrar menos de duas. As fotos principais de cada bloco seguem com o espaço reservado da marca.
- **Perguntas frequentes com `<details>`:** o acordeão abre e fecha sem JavaScript, pelo teclado, e o leitor de tela anuncia o estado sozinho.
- **404 de verdade para suíte inexistente:** com Cache Components, a página começa a ser enviada antes de saber que a categoria não existe, e a resposta saía com status 200. Como os endereços das suítes vêm da configuração, o `proxy.ts` barra o endereço desconhecido antes, e a resposta sai com 404.
- **Navegação instantânea entre suítes:** a categoria vem da URL, então o conteúdo da página fica num `<Suspense>`. Assim a casca da página é uma só para as três categorias e já vem pré-carregada (recomendação do Next 16.3 para o Partial Prefetching).
- **Como chegar sem mapa embutido:** um botão abre o mapa externo. Um mapa embutido traria cookies de terceiros e deixaria a página mais pesada.

**7.4 Reserva, contato e privacidade**

- **Formulários sem biblioteca:** o pedido de reserva (`/reservar`) e o contato usam o `<form>` nativo com Server Action e `useActionState`, do React 19. O plano previa React Hook Form, mas a versão nativa faz o mesmo com uma dependência a menos e **funciona antes de o JavaScript carregar** (testado com o JavaScript desligado).
- **Validação em dois lugares:** o navegador confere o básico (campo obrigatório, e-mail, data mínima); o servidor confere tudo de novo com Zod, porque qualquer pessoa pode enviar um pedido sem passar pela tela. Os erros voltam como códigos, e o texto de cada um ("Preencha este campo.", "A saída precisa ser depois da chegada.") fica com os outros textos do site. Datas são comparadas no fuso do hotel.
- **Acessível:** cada erro fica ligado ao seu campo (`aria-describedby`, `aria-invalid`), um resumo é anunciado ao leitor de tela e, no sucesso, o foco vai para a mensagem de confirmação.
- **Anti-spam sem captcha:** um campo invisível que só robôs preenchem e um tempo mínimo de preenchimento. Quando parece robô, o site responde como se tivesse dado certo, para não ensinar o que foi barrado.
- **Modo de demonstração:** sem as variáveis do Resend (`.env.example`), os formulários funcionam e avisam que nada foi enviado. É como o portfólio roda.
- **"Reservar esta suíte"** chega ao formulário com a categoria já marcada. Com motor de reservas configurado, `/reservar` leva direto a ele.
- **Política de privacidade (LGPD)** escrita a partir do que os formulários coletam de fato, com os dados da empresa vindos da configuração. Inclui o único cookie que o site grava (o de idioma, do next-intl). Para um hotel real, precisa de revisão jurídica.

**7.5 SEO, acessibilidade e desempenho**

- **Metadados de cada página num só lugar** (`src/seo/metadata.ts`): título, descrição, endereço canônico, versões por idioma (`hreflang`, com `x-default`) e as tags de compartilhamento (Open Graph e Twitter). As páginas só informam o caminho e os textos.
- **Sitemap, robots e manifesto** gerados pelo Next a partir da configuração: as páginas das suítes entram no sitemap conforme as categorias cadastradas. O endereço do site vem de `NEXT_PUBLIC_SITE_URL`.
- **Dados estruturados (schema.org `Hotel`)** na Início, só com os campos preenchidos: sem endereço, telefone ou preço na configuração, eles não aparecem para o Google.
- **Uma imagem de compartilhamento por página**, gerada com `next/og`: foto da página, título em Cormorant Garamond e o logotipo. O `next/og` só gera PNG (perto de 2 MB cada), então o `sharp` converte para JPEG (de 40 a 140 KB). Todo o trabalho fica numa função com `"use cache"`, e assim as imagens são geradas uma vez, no build, em vez de a cada visita.
- **Acessibilidade conferida com axe** nas 11 páginas, no celular e no computador: nenhuma violação. A auditoria achou dois problemas, já corrigidos: duas regiões com o mesmo nome na página da suíte e a barra Reservar do celular fora de qualquer região da página. Também foram testados a navegação só pelo teclado (link "pular para o conteúdo", menu do celular com foco preso e Esc) e telas de 320 px sem rolagem lateral.
- **Lighthouse acima de 95** em todas as páginas e nas quatro categorias (desempenho, acessibilidade, boas práticas e SEO), no celular e no computador. No celular, o maior elemento aparece em 0,8 a 1,6 s, sem deslocamento de layout.
- **Fotos maiores:** as fotos do Gemini têm 1264 a 1376 px de largura e ficam macias em telas grandes. O guia de fotografia agora explica como ampliá-las 2× com IA (Upscayl), e um teste confere que cada foto da lista existe no disco quando está ligada no site.

---

## Estrutura do repositório

```
brand-exploration/
  concepts/        As três direções de símbolo (Horizonte, Portal, Monograma)
  previews/        Prévias para revisão
  tools/           Scripts que geram logos, padrões e ícones
src/
  app/             Páginas e layout (App Router), com o idioma em [locale]
  components/      Cabeçalho, menu, rodapé, seções da Início e componentes de interface
  config/          Dados do hotel (hotel.ts), validação, links e formatação
  content/         Lista de fotos do site (photos.ts)
  forms/           Validação, anti-spam, envio de e-mail e Server Actions dos formulários
  i18n/            Rotas por idioma (next-intl)
  messages/        Textos do site por idioma
  seo/             Metadados, dados estruturados e imagens de compartilhamento
assets/
  fonts/           Fonte das imagens de compartilhamento (com licença)
docs/
  guia-de-fotografia.md     Direção de arte e lista de cenas para as fotos
  mapa-do-site-e-textos.md  Páginas, seções, textos e campos de configuração
public/
  brand/           Logotipos, símbolos, favicon, padrões e elementos (com README)
  icons/           Ícones avulsos e sprite.svg (com README)
  images/          Fotos organizadas por tema (hero, suítes, arquitetura…)
  textures/        Reservado para texturas
  videos/          Reservado para vídeos
```

## Como rodar o site

Requer Node.js 24.

```bash
npm install
cp .env.example .env.local   # endereço do site e, se quiser enviar e-mails, as chaves do Resend
npm run dev                   # http://localhost:3000
npm test                      # testes
npm run lint                  # ESLint
npm run build                 # build de produção
```

Para adaptar a um hotel real, preencha `src/config/hotel.ts`, os textos em `src/messages/pt.json` e as fotos em `src/content/photos.ts`.

## Como gerar os arquivos de marca

Os scripts usam [opentype.js](https://github.com/opentypejs/opentype.js) (para converter texto em vetor), [sharp](https://sharp.pixelplumbing.com/) (para os PNG) e as fontes via [Fontsource](https://fontsource.org/).

```bash
npm install opentype.js sharp @fontsource/cormorant-garamond @fontsource/manrope
NODE_PATH=./node_modules node brand-exploration/tools/build-brand.js .
NODE_PATH=./node_modules node brand-exploration/tools/build-patterns.js .
NODE_PATH=./node_modules node brand-exploration/tools/build-icons.js .
```

Os arquivos em `public/brand` e `public/icons` não devem ser editados à mão: altere o script e gere de novo.

## Créditos

| Área | Crédito |
|---|---|
| Tipografia | Cormorant Garamond e Manrope (SIL Open Font License) |
| Fotografia | Imagens geradas por IA (Midjourney e Google Gemini), com direção de arte própria |
| Desenvolvimento assistido | Claude Code |

**Aviso:** o ARÁ é uma marca fictícia, criada para portfólio. As fotos não retratam um lugar real.

## Autoria

**Maria Mariah**, desenvolvedora front-end

[LinkedIn](https://www.linkedin.com/in/maria-mariah-queiroga-508757182/) · [Portfólio](https://itsmariah.github.io)
