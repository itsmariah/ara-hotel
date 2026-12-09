# ARÁ: guia de fotografia (imagens geradas por IA)

Objetivo: produzir uma biblioteca de imagens que pareça ter sido feita **num único hotel, por um único fotógrafo, na mesma semana**. Este guia define o hotel (que não existe), a luz, a cor, o enquadramento e a lista de cenas, com comandos prontos para colar.

Os comandos estão em inglês porque os geradores respondem melhor assim. Os textos alternativos (alt) estão em português e vão para o site.

---

## 1. O hotel que vamos fotografar

Todas as imagens descrevem o mesmo lugar. Esta é a "bíblia" do ARÁ:

- **Implantação:** pavilhões baixos (um a dois pavimentos), espalhados no alto de uma falésia de arenito ocre, sobre um mar verde-azulado. O hotel some na vegetação; nunca há um prédio dominando a paisagem.
- **Arquitetura:** paredes de reboco de cal em tom areia, cantos arredondados, **aberturas em arco alto** (o Portal do logotipo), pisos de pedra arenito clara, telhados verdes ou pérgolas de piaçava.
- **Materiais:** madeira escura de cumaru (decks, venezianas, móveis), cobogós de terracota, cerâmica artesanal, linho cru, palha trançada, latão envelhecido nos detalhes.
- **Vegetação nativa:** coqueiros, cajueiros, vegetação de restinga, bromélias, buganvílias. Nada de jardim tropical genérico de resort.
- **Interiores:** poucos objetos, muito vazio, redes de dormir de algodão cru, luz filtrada por cobogós e cortinas de linho.
- **Pessoas:** raras, pequenas no quadro, de costas ou em silhueta. Nunca olhando para a câmera, nunca posando.

## 2. Luz, cor e acabamento

| Item | Regra |
|---|---|
| Luz exterior | Final da tarde (golden hour) ou logo após o pôr do sol. Sol baixo, sombras longas. Sem sol do meio-dia. |
| Luz interior | Manhã suave e lateral, ou fim de tarde dourado entrando pelos arcos. Lâmpadas quentes só no anoitecer. |
| Paleta | Puxada para as cores da marca: verdes escuros (Forest), brancos quentes (Linen), areia (Sand), terracota (Clay), verde acinzentado (Foliage). |
| Saturação | Contida. O turquesa do mar é verde-acinzentado, não azul piscina. Verdes dessaturados. |
| Acabamento | Cara de filme de médio formato: grão fino, contraste suave, pretos levemente abertos. |
| Proibido | HDR, cor exagerada, olho de peixe, aparência de render 3D, guarda-sóis enfileirados, multidões, texto, logotipos, prédios altos. |

## 3. Enquadramento

- **Assimetria e espaço negativo:** deixe um terço do quadro vazio (céu, parede, mar) onde o texto do site possa entrar sem cobrir o assunto.
- **Altura dos olhos ou um pouco abaixo**, lentes normais (35 a 50 mm). Vista aérea só na paisagem do hero.
- **Um assunto por imagem.** Se dá para descrever a foto em duas palavras ("arco e sombra"), está certo.
- **O arco como assinatura:** sempre que fizer sentido, enquadre através de um arco ou mostre a sombra de um arco.

## 4. Blocos de comando

Cada cena da lista (seção 7) traz só a descrição do que aparece. Monte o comando assim:

```
<CENA>, <BASE>, <ESTILO> <PARÂMETROS>
```

**BASE** (o hotel):
```
at ARÁ, an exclusive boutique hotel on the cliff-top coast of northeast Brazil, low-rise organic architecture, sand-coloured lime plaster walls with rounded corners, tall arched openings, pale local sandstone floors, dark cumaru hardwood, terracotta cobogó screens, raw linen textiles, native coconut palms, cashew trees and restinga vegetation
```

**ESTILO** (a fotografia):
```
editorial luxury hotel photography, quiet luxury, warm low golden-hour light, soft long shadows, muted earthy palette of deep forest green, warm linen white, sand and clay, desaturated greens, sea in muted green-teal, shot on medium format film, Kodak Portra 400, fine grain, gentle contrast, asymmetric composition with generous negative space, no text, no logos
```

**PARÂMETROS** (exemplo no Midjourney; ajuste à ferramenta e à versão que você usar):
```
--ar 16:9 --style raw --no people facing camera, crowds, umbrellas, HDR, neon, skyscrapers, text, watermark, oversaturated, fisheye, 3d render
```

Em outras ferramentas (Flux, Ideogram, Firefly...), use BASE + ESTILO como prompt e a lista do `--no` como prompt negativo, se a ferramenta tiver esse campo.

## 5. Como manter tudo coerente

1. **Primeiro as âncoras.** Gere só as 3 imagens marcadas como ÂNCORA na lista: a vista aérea (define a arquitetura), a suíte (define os interiores) e a piscina ao entardecer (define a luz). Faça várias tentativas e escolha a melhor de cada.
2. **Revisão comigo.** Coloque as âncoras escolhidas em `public/images/` com os nomes da lista e me avise. Eu confiro contra a marca (cores, materiais, arcos, espaço para texto) antes de você seguir.
3. **Âncoras como referência.** Daí em diante, todas as gerações usam as âncoras aprovadas como referência de estilo (no Midjourney, `--sref` com o link das âncoras) e, quando o assunto é o próprio hotel, também como referência de imagem. Mantenha a mesma ferramenta e versão do início ao fim.
4. **Em lotes por pasta**, sempre comparando lado a lado com as âncoras. Imagem que destoa na luz ou na cor sai, mesmo que seja bonita.

### Comandos prontos das âncoras (Midjourney)

Configuração para a sessão inteira: use a versão mais recente do Midjourney e **não troque de versão** até o fim. Deixe a personalização (`--p`) **desligada**, porque ela puxa o estilo para o seu gosto pessoal e quebra a consistência entre as imagens. O `--s 100` mantém a imagem fotográfica, sem enfeitar.

**A1: `hero/hero-01-landscape.jpg`**
```
aerial drone view at golden hour of ochre sandstone cliffs above a calm muted green-teal sea, the hotel's low arched pavilions half hidden in native vegetation along the cliff top, long shadows, sea filling the right side, empty sky in the upper left, at ARÁ, an exclusive boutique hotel on the cliff-top coast of northeast Brazil, low-rise organic architecture, sand-coloured lime plaster walls with rounded corners, tall arched openings, pale local sandstone floors, dark cumaru hardwood, terracotta cobogó screens, raw linen textiles, native coconut palms, cashew trees and restinga vegetation, editorial luxury hotel photography, quiet luxury, warm low golden-hour light, soft long shadows, muted earthy palette of deep forest green, warm linen white, sand and clay, desaturated greens, sea in muted green-teal, shot on medium format film, Kodak Portra 400, fine grain, gentle contrast, asymmetric composition with generous negative space, no text, no logos --ar 16:9 --style raw --s 100 --no crowds, umbrellas, HDR, neon, skyscrapers, text, watermark, oversaturated, fisheye, 3d render
```

**A2: `hero/hero-03-experience.jpg`**
```
infinity pool edge merging with the sea horizon at dusk, the sun a low half-disc resting on the horizon, two raw linen loungers, a single person seen from behind sitting at the pool edge, small in the frame, at ARÁ, an exclusive boutique hotel on the cliff-top coast of northeast Brazil, low-rise organic architecture, sand-coloured lime plaster walls with rounded corners, tall arched openings, pale local sandstone floors, dark cumaru hardwood, raw linen textiles, native coconut palms, editorial luxury hotel photography, quiet luxury, warm low golden-hour light, soft long shadows, muted earthy palette of deep forest green, warm linen white, sand and clay, sea in muted green-teal, shot on medium format film, Kodak Portra 400, fine grain, gentle contrast, asymmetric composition with generous negative space, no text, no logos --ar 16:9 --style raw --s 100 --no crowds, umbrellas, HDR, neon, text, watermark, oversaturated, fisheye, 3d render
```

**A3: `accommodations/suite-ocean-bedroom.jpg`**
```
suite bedroom with a low cumaru bed dressed in raw linen, a tall arched window framing the sea, sheer linen curtain moving slightly, soft morning side light, very few objects, at ARÁ, an exclusive boutique hotel on the coast of northeast Brazil, organic architecture, sand-coloured lime plaster walls with rounded corners, pale local sandstone floor, dark cumaru hardwood, terracotta cobogó screen, handmade ceramics, editorial luxury hotel photography, quiet luxury, muted earthy palette of deep forest green, warm linen white, sand and clay, sea in muted green-teal, shot on medium format film, Kodak Portra 400, fine grain, gentle contrast, asymmetric composition with generous negative space, no text, no logos --ar 3:2 --style raw --s 100 --no people, clutter, HDR, neon, text, watermark, oversaturated, fisheye, 3d render
```

Dicas para as âncoras:
- Use **Vary (Subtle)** para refinar uma imagem quase certa e **Vary (Region)** para corrigir só um trecho, como um arco torto ou uma placa com texto.
- Use **Upscale** apenas na versão final.
- Se o mar sair azul demais, acrescente `deep green-grey ocean` no começo do comando.
- Se a arquitetura sair parecendo resort comum, repita `tall rounded arches` e `hidden in vegetation` mais perto do início do comando.

### Depois das âncoras aprovadas

- **Referência de estilo:** acrescente `--sref <link A1> <link A2> <link A3>` a todos os comandos. O `--sw` controla a força da referência; comece no padrão e só aumente se as cores se afastarem.
- **Mesmo hotel:** em cenas de arquitetura e de suítes, cole também o link da âncora correspondente **no começo** do comando, como referência de imagem. Ajuste o peso com `--iw` (entre 0,5 e 1) para manter os materiais sem copiar o enquadramento.
- **Versões para celular do hero:** use a imagem aprovada e mude o formato com **Zoom Out**/**Pan** para 9:16 (ou gere de novo com `--ar 9:16` e o mesmo `--sref`). O assunto vai para a metade de baixo do quadro.
- **Texturas:** acrescente `--tile` para gerar imagens que se repetem sem emenda.

### Com o Gemini (ferramenta usada nas âncoras aprovadas em 08/12/2026)

O Gemini não aceita parâmetros (`--ar`, `--no`...). O formato e as restrições vão escritos no texto, e o nome "ARÁ" fica fora do comando para ele não inventar placas. A consistência vem de uma conversa só: a primeira mensagem anexa as três âncoras e fixa o estilo. Depois, uma cena por mensagem.

**Mensagem de abertura** (anexe `hero-01-landscape.jpg`, `hero-03-experience.jpg` e `suite-ocean-bedroom.jpg`):
```
I'm creating a consistent set of editorial photographs for a boutique hotel on the cliff-top coast of northeast Brazil. The three attached images are the approved references: they define the architecture, the materials, the light and the colour palette. Every image I ask for in this conversation must look like it was shot at this same hotel, by the same photographer, on the same film. Architecture: sand-coloured lime plaster walls with soft rounded corners, tall rounded arches, terracotta cobogó screens, pale sandstone floors, dark cumaru wood, raw linen, native coconut palms and restinga vegetation; flat roofs hidden behind parapets, never pitched tile roofs. Palette: warm and muted, deep forest green, linen white, sand and clay; the sea is always muted green-teal, never bright blue. Look: medium format film, Kodak Portra 400, fine grain, gentle contrast, asymmetric composition with generous empty space for a headline. Never include text, signs, logos or watermarks. Don't generate anything yet: reply "OK" and I'll send the scenes one by one.
```

**`hero/hero-02-architecture.jpg`**
```
Scene: a wide 16:9 landscape photograph, same hotel as the references. A long open corridor of tall rounded arches running along the sea side of a pavilion. Low late-afternoon sun enters from the side and projects arch-shaped shadows across the pale sandstone floor. One wall is a terracotta cobogó screen. Through the arches, the muted green-teal sea and a level horizon. Quiet and empty, no people. Keep the upper part of the frame calm and uncluttered, with room for a headline. Same warm light as the pool reference.
```

**`architecture/facade-golden-hour.jpg`**
```
Scene: a horizontal 3:2 photograph, same hotel as the references. The main pavilion facade seen from a sandstone garden path at golden hour. Three tall rounded arched openings, with warm interior light glowing inside. Coconut palms framing the edges of the frame, soft long shadows. Sand-coloured lime plaster with rounded corners and a flat roof hidden behind a low parapet, the same architecture as the aerial reference. No people.
```

**`experiences/jangada-sunset.jpg`**
```
Scene: a horizontal 3:2 photograph on the beach below the same ochre cliffs as the aerial reference. A traditional northeastern Brazilian jangada resting on the sand at sunset: a low, flat raft of weathered wooden planks with one tall mast and a single large, pale, slightly worn triangular sail. One fisherman seen from afar, small in the frame. Low sun near the horizon, warm light, the sea muted green-teal, wet sand reflecting the sky.
```

**`gastronomy/restaurant-dusk.jpg`**
```
Scene: a horizontal 3:2 photograph, same hotel as the references. The open-air restaurant at dusk, under a pergola covered with woven piaçava palm fibre. Wooden tables with raw linen tablecloths, handmade ceramic plates, small warm lanterns just lit. Beyond a row of tall rounded arches, the sea and the last warm glow on the horizon under a blue-hour sky. Empty tables, or one or two distant guests softly out of focus.
```

**Versões para celular do hero** (uma mensagem por imagem, anexando a versão 16:9 aprovada; salve como `hero-01-landscape-mobile.jpg`, `hero-02-architecture-mobile.jpg`, `hero-03-experience-mobile.jpg`):
```
Recompose the attached image as a vertical 9:16 photograph for a phone screen. Same scene, same light, same colours, same materials. Place the main subject in the lower half of the frame and extend the calm sky or wall in the upper half. Do not add new objects, people or text.
```
Na `hero-03-experience-mobile`, acrescente: `Keep the sun resting exactly on the horizon, a little below the middle of the frame.` Se a recomposição mudar demais a cena, gere de novo com o comando da cena original, trocando o formato por `a vertical 9:16 photograph`.

## 6. Entrega dos arquivos

- **Formato:** JPG em qualidade máxima, sRGB. O Next.js gera WebP/AVIF sozinho depois; não converta antes.
- **Tamanho mínimo:** 2560 px no lado maior (hero: 3200 px, se a ferramenta permitir ampliação).
- **Nome:** exatamente o da lista, em minúsculas e com hífens, na pasta indicada.
- **Conferência de defeitos de IA:** arcos tortos ou assimétricos, colunas a mais, linhas do horizonte inclinadas, letras ou placas inventadas, mãos e rostos deformados, reflexos impossíveis na água. Corrija com o recurso de edição de área (inpainting) da ferramenta ou descarte.
- **Ampliação:** veja a seção 6.1 quando a ferramenta entregar menos que o tamanho mínimo.
- **Créditos:** no portfólio, identifique as imagens como geradas por IA. Confira os termos de uso comercial da ferramenta escolhida. Em um site real para cliente, estas imagens servem de referência para a sessão de fotos de verdade.

### 6.1 Ampliação com IA (Upscayl ou similar)

O Gemini entrega 1264 × 848 px (3:2) e 1376 × 768 px (16:9). No site, isso basta para celular, mas fica macio em telas grandes e de alta densidade. Antes de publicar, amplie cada foto **2×**.

| Arquivo (em `public/images/`) | Hoje | Depois de 2× |
|---|---|---|
| `hero/hero-01-landscape.jpg` | 1376 × 768 | 2752 × 1536 |
| `hero/hero-02-architecture.jpg` | 1376 × 768 | 2752 × 1536 |
| `hero/hero-03-experience.jpg` | 1376 × 768 | 2752 × 1536 |
| `architecture/facade-golden-hour.jpg` | 1264 × 848 | 2528 × 1696 |
| `accommodations/suite-ocean-bedroom.jpg` | 1264 × 848 | 2528 × 1696 |
| `experiences/jangada-sunset.jpg` | 1264 × 848 | 2528 × 1696 |
| `gastronomy/restaurant-dusk.jpg` | 1264 × 848 | 2528 × 1696 |

Passo a passo no [Upscayl](https://upscayl.org) (gratuito, roda no computador):

1. Guarde os originais fora do repositório, por exemplo numa pasta `originais/` na sua área de trabalho.
2. No Upscayl, escolha o modo **Batch** e aponte para uma cópia da pasta com as fotos.
3. **Modelo:** um de fotografia (*Upscayl Standard* ou *High Fidelity*). Evite os de ilustração (*Digital Art*), que deixam a pele e a madeira com aspecto de pintura.
4. **Escala:** 2×. **Formato de saída:** JPG, qualidade 90. Valores maiores só aumentam o arquivo.
5. Compare cada resultado com o original, em 100 %: textura de madeira, palha e areia devem continuar naturais, sem aspecto de plástico, sem contornos brilhantes e sem detalhes inventados nos arcos e nas letras. Se uma foto piorar, mantenha o original.
6. Substitua os arquivos em `public/images/` **com o mesmo nome**. O site lê as novas dimensões sozinho; não é preciso mexer no código.

Cada foto ampliada deve ficar entre 1 e 3 MB. O Next.js entrega ao visitante versões redimensionadas e comprimidas (WebP/AVIF), então o tamanho do arquivo-fonte não pesa no carregamento.

## 7. Lista de cenas

Prioridade: **P1**, necessária para a Home; **P2**, páginas internas; **P3**, complementos.

### hero/ (as três cenas da Home)

Cada cena precisa de duas versões: **16:9** para computador e **9:16** para celular (`-mobile`). No 9:16, peça o assunto na metade de baixo e o céu em cima.

| Arquivo | Prioridade | Cena (comando) | Alt |
|---|---|---|---|
| `hero-01-landscape.jpg` · ÂNCORA | P1 | `aerial drone view at golden hour of ochre sandstone cliffs above a calm muted green-teal sea, the hotel's low arched pavilions half hidden in native vegetation along the cliff top, long shadows, sea filling the right side, empty sky in the upper left` | Vista aérea das falésias ao entardecer, com os pavilhões do ARÁ entre a vegetação, sobre o mar. |
| `hero-02-architecture.jpg` | P1 | `a long open corridor of tall rounded arches facing the sea, late sun projecting arch-shaped shadows across the sandstone floor, one terracotta cobogó wall, quiet and empty` | Corredor de arcos aberto para o mar, com sombras dos arcos projetadas no piso de pedra. |
| `hero-03-experience.jpg` · ÂNCORA | P1 | `infinity pool edge merging with the sea horizon at dusk, the sun a low half-disc resting on the horizon, two raw linen loungers, a single person seen from behind sitting at the pool edge, small in the frame` | Piscina de borda infinita ao entardecer, com o sol tocando o horizonte e uma pessoa sentada de costas. |

A última cena repete o símbolo da marca: o sol pousado no horizonte. Vale insistir até acertar.

### architecture/

| Arquivo | Prioridade | Formato | Cena | Alt |
|---|---|---|---|---|
| `facade-golden-hour.jpg` | P1 | 3:2 | `the main pavilion facade seen from the garden path, three tall arched openings glowing warm inside, coconut palms framing, golden hour` | Fachada do pavilhão principal com três arcos iluminados ao entardecer. |
| `lobby-double-height.jpg` | P2 | 4:5 | `double-height reception space with a woven piaçava ceiling, a single long cumaru wood bench, light entering through a tall arch, almost empty` | Recepção com pé-direito duplo, teto de piaçava e luz entrando por um arco. |
| `cobogo-light.jpg` | P2 | 4:5 | `terracotta cobogó wall casting a patterned shadow onto a lime plaster wall and floor, late afternoon sun` | Parede de cobogó projetando sombras desenhadas na parede de cal. |
| `garden-path-dusk.jpg` | P2 | 3:2 | `sandstone path through restinga vegetation and cashew trees leading to a pavilion, low warm lanterns just lit, blue hour sky` | Caminho de pedra entre a vegetação nativa levando a um pavilhão, ao anoitecer. |
| `aerial-pavilions.jpg` | P3 | 4:5 | `top-down aerial view of curved green roofs of the pavilions among palms and paths, cliff edge and sea at one side` | Vista aérea de cima dos telhados verdes entre os coqueiros, à beira da falésia. |

### accommodations/

Os nomes de categoria (Jardim, Mar, Villa) são provisórios e configuráveis.

| Arquivo | Prioridade | Formato | Cena | Alt |
|---|---|---|---|---|
| `suite-ocean-bedroom.jpg` · ÂNCORA | P1 | 3:2 | `suite bedroom with a low cumaru bed dressed in raw linen, a tall arched window framing the sea, sheer linen curtain moving slightly, soft morning side light, very few objects` | Suíte com cama baixa de linho e janela em arco emoldurando o mar. |
| `suite-terrace-hammock.jpg` | P2 | 4:5 | `private terrace with a raw cotton hammock between wooden posts, view to the sea through palms, late afternoon` | Varanda privativa com rede de algodão e vista do mar entre coqueiros. |
| `suite-bathroom-stone.jpg` | P2 | 4:5 | `bathroom with a carved sandstone bathtub under an arched opening to a private garden, lime plaster walls, a folded linen towel` | Banheiro com banheira de pedra sob um arco aberto para um jardim privativo. |
| `suite-garden-living.jpg` | P2 | 3:2 | `garden suite living corner, low linen sofa, handmade ceramic lamp, cobogó screen filtering light, potted bromeliad` | Sala da suíte jardim com sofá de linho e luz filtrada pelo cobogó. |
| `villa-private-pool.jpg` | P2 | 3:2 | `small private plunge pool in a walled courtyard of lime plaster, arched doorway to the bedroom, frangipani tree shadow, golden hour` | Piscina privativa em pátio murado, com porta em arco para o quarto. |
| `suite-detail-morning.jpg` | P3 | 4:5 | `close detail of a rumpled raw linen bedsheet and a ceramic cup of coffee on a wooden tray, morning light` | Detalhe de lençol de linho e café em xícara de cerâmica pela manhã. |

### experiences/

| Arquivo | Prioridade | Formato | Cena | Alt |
|---|---|---|---|---|
| `spa-treatment-room.jpg` | P2 | 4:5 | `spa treatment room with a single wooden massage table, warm stone walls, light through a small high arch, dried palm leaves, calm` | Sala de tratamento do spa com paredes de pedra e luz por um pequeno arco. |
| `spa-outdoor-shower.jpg` | P3 | 4:5 | `outdoor shower against a sandstone wall surrounded by tropical foliage, water drops in backlight` | Ducha ao ar livre junto a uma parede de pedra, cercada de vegetação. |
| `yoga-deck-sunrise.jpg` | P2 | 3:2 | `wooden deck on the cliff edge at sunrise, two rolled linen mats, empty, sea and soft haze` | Deck de madeira na beira da falésia ao nascer do sol, com tapetes enrolados. |
| `jangada-sunset.jpg` | P1 | 3:2 | `a traditional wooden jangada sailboat with a pale triangular sail on the sand at sunset, a fisherman seen from afar` | Jangada de vela triangular na areia ao pôr do sol. |
| `beach-picnic.jpg` | P3 | 4:5 | `private picnic on the beach at the foot of the cliffs, linen blanket, woven baskets, tropical fruits, late afternoon` | Piquenique privativo na praia, ao pé das falésias. |
| `cliff-walk.jpg` | P3 | 3:2 | `two small figures walking along the cliff-top trail seen from behind, vast sea, golden light` | Duas pessoas caminhando de costas pela trilha no alto da falésia. |

### gastronomy/

| Arquivo | Prioridade | Formato | Cena | Alt |
|---|---|---|---|---|
| `restaurant-dusk.jpg` | P1 | 3:2 | `open-air restaurant under a piaçava pergola at dusk, wooden tables with linen, small warm lanterns, the sea beyond the arches` | Restaurante ao ar livre sob pérgola de piaçava, ao anoitecer, com o mar ao fundo. |
| `fire-kitchen.jpg` | P2 | 4:5 | `chef's hands placing fish wrapped in banana leaf over an open wood fire grill, embers, smoke in backlight` | Mãos do chef colocando peixe na folha de bananeira sobre a brasa. |
| `dish-moqueca.jpg` | P2 | 4:5 | `seafood moqueca in a black clay pot on a linen-covered table, top-down, herbs, lime, minimal styling` | Moqueca de frutos do mar em panela de barro, vista de cima. |
| `breakfast-tapioca.jpg` | P2 | 4:5 | `breakfast table by an arched window, tapioca, tropical fruits, cashew fruit, handmade ceramics, morning light` | Café da manhã com tapioca e frutas junto a uma janela em arco. |
| `cocktail-caju.jpg` | P3 | 4:5 | `a cashew-fruit cocktail in a heavy glass on a sandstone ledge, sea blurred behind, golden hour` | Drinque de caju sobre a mureta de pedra, com o mar desfocado. |
| `table-by-the-sea.jpg` | P3 | 3:2 | `a single table set for two on the deck at sunset, linen, ceramic plates, one candle, horizon` | Mesa para dois posta no deck ao pôr do sol. |

### details/

| Arquivo | Prioridade | Formato | Cena | Alt |
|---|---|---|---|---|
| `detail-arch-shadow.jpg` | P2 | 4:5 | `the shadow of an arch on a lime plaster wall with a single palm leaf shadow, minimal` | Sombra de um arco e de uma folha de palmeira na parede de cal. |
| `detail-room-key.jpg` | P3 | 1:1 | `a brass room key with an arch-shaped terracotta tag lying on raw linen` | Chave de latão com chaveiro de terracota em forma de arco sobre linho. |
| `detail-ceramics.jpg` | P3 | 4:5 | `stack of handmade matte ceramic plates in sand and forest green glazes` | Pratos de cerâmica artesanal em tons areia e verde-escuro. |
| `detail-straw-weave.jpg` | P3 | 1:1 | `close-up of woven piaçava and straw basket texture with side light` | Detalhe da trama de piaçava e palha. |
| `detail-bougainvillea.jpg` | P3 | 4:5 | `bougainvillea branch against a sand-coloured wall, soft afternoon light` | Galho de buganvília contra a parede cor de areia. |

### textures/ (fundos e materiais)

Para texturas, **troque o bloco ESTILO** por:
```
flat top-down texture photograph, evenly lit, no perspective, no objects, seamless, high detail, muted natural colour
```
Formato 1:1, 3000 px. Se a ferramenta tiver opção de imagem repetível sem emenda (no Midjourney, `--tile`), use.

| Arquivo | Cena |
|---|---|
| `texture-sandstone.jpg` | `pale sandstone surface with subtle natural grain` |
| `texture-cumaru-wood.jpg` | `dark cumaru hardwood planks, fine grain` |
| `texture-sand.jpg` | `fine beach sand with soft wind ripples, warm` |
| `texture-linen.jpg` | `raw natural linen fabric weave, slightly creased` |
| `texture-lime-plaster.jpg` | `sand-coloured lime plaster wall, soft trowel marks` |

## 8. Vídeos (opcional, depois das imagens aprovadas)

A partir das imagens do hero, gere vídeos curtos com uma ferramenta de imagem para vídeo (Runway, Kling, Veo ou similar):

- `videos/hero-01-landscape.mp4`: drone avançando lentamente sobre a falésia, 6 a 8 s.
- `videos/hero-03-experience.mp4`: água da piscina mal se mexendo e o sol descendo no horizonte, 6 a 8 s, câmera parada.

Movimento mínimo, sem cortes, sem som. Em 1080p, os vídeos precisam ficar leves (menos de 4 MB cada) para não pesar na Home.

---

**Ordem de trabalho:** âncoras (3) → revisão → restante da P1 (4, mais as versões para celular do hero) → P2 → P3 → texturas → vídeos.
