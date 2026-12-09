# ARÁ: mapa do site e textos

Este documento define quais páginas o site terá, o que vai em cada seção, em que ordem, com qual foto e com qual texto. Ele é a base para montar o site no Next.js depois.

**Convenções**
- `[CAMPO]` é um dado do negócio. Não é inventado aqui: vem de um arquivo de configuração e é preenchido por quem usar o site. A lista completa está na seção 6.
- `{opcional}` marca uma seção que pode ser ligada ou desligada na configuração, conforme o hotel ofereça ou não aquilo.
- As fotos citadas são as da lista do [guia de fotografia](guia-de-fotografia.md).
- Nomes de categorias de suíte (Jardim, Mar, Villa) e do restaurante são provisórios.

---

## 1. Decisões

Todas aprovadas em 09/12/2026.

| # | Decisão | Definição |
|---|---|---|
| 1 | Idioma ✓ | Site em português agora, com a estrutura preparada para inglês depois (`/en`). Hotéis desse perfil recebem muito hóspede estrangeiro; o inglês entra numa etapa própria. |
| 2 | Reserva ✓ | O botão "Reservar" leva para o motor de reservas do hotel (`[LINK_MOTOR_RESERVAS]`). Se o campo estiver vazio, o site mostra um formulário de pedido de reserva que chega por e-mail. |
| 3 | Categorias de suíte ✓ | Três categorias: Suíte Jardim, Suíte Mar e Villa. Configuráveis: nome, quantidade e ordem. |
| 4 | Preço no site ✓ | Mostrar "a partir de [PREÇO]" só se o campo estiver preenchido. Vazio, o card mostra apenas "Ver suíte". |
| 5 | Nome do restaurante ✓ | **Moquém**: a grelha de varas sobre o fogo para assar e defumar peixe, técnica nativa do Brasil. Vai como valor de exemplo em `[NOME_RESTAURANTE]`, que continua configurável. |
| 6 | Nome do hotel ✓ | Pesquisa de 09/12/2026: Aruá é o nome de um povo indígena de Rondônia (TI Rio Branco e Rio Guaporé, língua Tupi-Mondé ameaçada) e, como palavra comum, significa "bravio, arisco". Novo nome: **ARÁ**, do tupi antigo *'ara* (dia, tempo, luz do dia; Navarro, *Dicionário de tupi antigo*, 2013, p. 57-58, via Wiktionary: conferir no livro antes de publicar um texto sobre a origem). O símbolo Portal ficou; nome e slogan foram gerados de novo pelo script, com espaçamento entre letras de 0,32. |

---

## 2. Mapa do site

```
/                         Início
/suites                   Suítes (as categorias)
/suites/[categoria]       Página de cada categoria (jardim, mar, villa)
/experiencias             Experiências
/gastronomia              Gastronomia
/o-hotel                  O Hotel (arquitetura, materiais, a falésia)
/contato                  Contato, como chegar e perguntas frequentes
/reservar                 Formulário de pedido de reserva (só se não houver motor de reservas)
/privacidade              Política de privacidade
/404                      Página não encontrada
```

**Menu principal:** Suítes · Experiências · Gastronomia · O Hotel · Contato · **[Reservar]**
O logotipo leva ao Início. No celular, o menu abre em tela cheia (ícone `menu`) e o botão Reservar fica fixo no rodapé da tela.

**Rodapé:** assinatura institucional com o slogan · endereço, telefone, e-mail, WhatsApp · Instagram · links do menu · Política de privacidade · `[RAZÃO_SOCIAL]` · `[CNPJ]` · "© [ANO] ARÁ".

---

## 3. Voz e tom

O ARÁ fala pouco e devagar. O texto descreve o que se vê, se ouve e se sente, e deixa o resto para a foto.

- **Frases curtas.** Uma ideia por frase. Parágrafos de duas a quatro frases.
- **Concreto, não adjetivado.** "Paredes de cal e janelas em arco" em vez de "ambientes sofisticados e acolhedores".
- **Calmo, sem pressa.** Nada de exclamação, nada de urgência ("últimas vagas", "não perca").
- **Tratamento:** "você", com moderação. Muitas frases nem precisam de sujeito.
- **O tempo como fio.** O slogan é "Um lugar fora do tempo". O texto volta a isso: o sol, a maré, a sombra do arco que anda pelo chão.
- **Palavras que evitamos:** paraíso, refúgio, inesquecível, exclusivo (já está no descritor), experiência única, luxo, sofisticado, aconchegante, mágico.
- **Fatos só confirmados.** Nada de "o melhor", "premiado" ou "sustentável" sem dado real por trás.

---

## 4. Textos por página

### 4.1 Início (`/`)

**SEO:** título `ARÁ · Hotel boutique na falésia, [CIDADE], [UF]` · descrição `Pavilhões de cal e arco no alto da falésia, entre o mar e a restinga. Um hotel pequeno no litoral de [UF], feito para o tempo passar devagar.`

**1. Abertura (hero)**
Imagens em sequência lenta: `hero-01-landscape`, `hero-02-architecture`, `hero-03-experience`. Vídeo no lugar da primeira, se houver.
> # Um lugar fora do tempo.
> Pavilhões de cal e arco no alto da falésia, entre o mar e a restinga.
>
> [Reservar] [Conhecer as suítes]

**2. Apresentação**
Imagem: `facade-golden-hour` (a `hero-02-architecture` já passa na abertura, logo acima) ou `detail-arch-shadow`.
> O ARÁ
> ## Aqui, o dia é medido pelo sol.
> Um hotel pequeno, de poucos pavilhões espalhados no alto de uma falésia de arenito. Paredes de cal, madeira de cumaru e cobogós de barro deixam passar a brisa e a luz. De manhã, a sombra dos arcos atravessa o chão. No fim da tarde, o sol pousa no horizonte, bem em frente.
>
> [Conhecer o hotel]

**3. Suítes**
> ## Suítes
> [NÚMERO_SUITES] suítes, cada uma voltada para o mar ou para o jardim.

Três cards (imagem, nome, uma linha, preço opcional, link):
| Categoria | Linha | Imagem |
|---|---|---|
| Suíte Jardim | Luz filtrada pelo cobogó e um jardim só seu. | `suite-garden-living` |
| Suíte Mar | A cama de frente para a janela em arco e o mar inteiro nela. | `suite-ocean-bedroom` |
| Villa | Pátio murado, piscina privativa e o silêncio de uma casa. | `villa-private-pool` |

> [Ver todas as suítes]

**4. Experiências**
> ## Para os dias sem agenda
> Nada aqui é obrigatório. Mas, se quiser, há uma jangada esperando a maré, uma trilha pela borda da falésia e uma sala de pedra onde a única regra é respirar devagar.

Quatro itens com imagem: Jangada ao entardecer (`jangada-sunset`) · Trilha da falésia (`cliff-walk`) · Spa (`spa-treatment-room`) · Yoga ao nascer do sol (`yoga-deck-sunrise`).
> [Ver experiências]

**5. Gastronomia**
Imagem: `restaurant-dusk`.
> ## Cozinha de fogo e mar
> O peixe que chegou de manhã, a brasa acesa no fim da tarde, o caju, a mandioca e a tapioca de todo dia. Uma cozinha feita com o que a costa oferece, servida sob a pérgola, com o mar logo depois dos arcos.
>
> [Conhecer a gastronomia]

**6. Localização**
Fundo Forest com o padrão Horizonte.
> ## No alto da falésia
> [CIDADE], [UF] · a [DISTÂNCIA_AEROPORTO] de [AEROPORTO]
>
> [Como chegar]

**7. Chamada final**
> ## Reserve seus dias fora do tempo.
> [Reservar]

---

### 4.2 Suítes (`/suites`)

**SEO:** título `Suítes · ARÁ` · descrição `[NÚMERO_SUITES] suítes de cal, linho e madeira, voltadas para o mar ou para o jardim.`

**1. Abertura** (imagem `suite-ocean-bedroom`)
> # Suítes
> Poucos objetos, muito espaço e uma janela em arco onde o dia acontece.

**2. Categorias**, uma faixa por categoria, alternando foto à esquerda e à direita:

> ### Suíte Jardim
> No térreo, cercada pela restinga. O cobogó filtra o sol da tarde e desenha a parede. Uma varanda com rede abre para um jardim só seu.
> [ÁREA_JARDIM] m² · até [HÓSPEDES_JARDIM] hóspedes · {a partir de [PREÇO_JARDIM]}
> [Ver Suíte Jardim]

> ### Suíte Mar
> No alto do pavilhão, de frente para o horizonte. A cama baixa fica voltada para a janela em arco, e a cortina de linho é a única coisa entre você e o mar.
> [ÁREA_MAR] m² · até [HÓSPEDES_MAR] hóspedes · {a partir de [PREÇO_MAR]}
> [Ver Suíte Mar]

> ### Villa
> Uma casa inteira atrás de um muro de cal. Pátio com piscina privativa, sombra de jasmim-manga e um quarto que se abre por uma porta em arco.
> [ÁREA_VILLA] m² · até [HÓSPEDES_VILLA] hóspedes · {a partir de [PREÇO_VILLA]}
> [Ver Villa]

**3. Em todas as suítes** (lista com os ícones da marca; cada item liga ou desliga na configuração)
| Ícone | Texto |
|---|---|
| `bed` | Cama king com roupa de cama de linho |
| `breakfast` | Café da manhã incluído |
| `wifi` | Wi-Fi |
| `air-conditioning` | Ar-condicionado |
| `bathtub` | {Banheira} (só nas categorias que tiverem) |
| `sea-view` | {Vista para o mar} (só nas categorias que tiverem) |
| `pet-friendly` | {Aceitamos pets} |
| `accessibility` | {Suíte adaptada disponível} |

**4. Bom saber**
> Check-in a partir das [HORA_CHECKIN] · Check-out até as [HORA_CHECKOUT]
> [POLÍTICA_CRIANÇAS] · [POLÍTICA_CANCELAMENTO]

---

### 4.3 Página de cada categoria (`/suites/[categoria]`)

Modelo único, preenchido pela configuração de cada categoria:

1. **Abertura:** foto principal, nome, linha curta (a mesma do card).
2. **Texto:** o parágrafo da categoria (4.2) mais um segundo parágrafo opcional.
3. **Números:** área, hóspedes, cama, vista, com ícones (`area`, `guests`, `bed`, `sea-view`).
4. **Galeria:** 3 a 6 fotos, com setas `arrow-left` e `arrow-right`.
5. **Comodidades:** a lista de 4.2, filtrada para a categoria.
6. **Reserva:** "a partir de [PREÇO]" (opcional) e botão [Reservar esta suíte], que já leva a categoria escolhida para o motor ou formulário.
7. **Outras suítes:** cards das outras categorias.

Segundos parágrafos propostos:
- **Jardim:** "A varanda é o cômodo mais usado. Uma rede de algodão cru, o canto dos pássaros da restinga de manhã e, no fim da tarde, a luz dourada entrando de lado."
- **Mar:** "Acorde com a claridade subindo devagar do horizonte. O banheiro de pedra tem banheira sob um arco aberto para o céu." (Ajustar se a banheira não fizer parte da categoria.)
- **Villa:** "Para quem quer ficar mais tempo ou não quer ser encontrado. A piscina é pequena e funda, feita para mergulhar e ficar olhando a sombra das folhas na parede."

---

### 4.4 Experiências (`/experiencias`)

**SEO:** título `Experiências · ARÁ` · descrição `Jangada ao entardecer, trilha pela falésia, spa e yoga ao nascer do sol.`

**1. Abertura** (imagem `hero-03-experience`; com `jangada-sunset`, a foto se repetiria logo no primeiro item)
> # Para os dias sem agenda
> O que fazer quando não há nada a fazer. Algumas sugestões, todas sem pressa.

**2. Lista de experiências** (cada uma: foto, título, texto, linha de informação, `{opcional}`)

> ### Jangada ao entardecer
> Um passeio de jangada, o barco de vela triangular da costa, quando o vento vira no fim da tarde. Você vai sentado no tablado de madeira, até o sol tocar a água.
> [DURAÇÃO] · [CONDIÇÃO: incluso ou à parte] · sujeito à maré e ao vento

> ### Trilha da falésia
> Um caminho pela borda do arenito, entre cajueiros e restinga, com o mar sempre à direita. Melhor cedo, antes do sol subir, ou no fim da tarde.
> [DURAÇÃO] · [NÍVEL]

> ### Spa
> Uma sala de paredes de pedra, uma mesa de madeira e a luz que entra por um arco pequeno, lá no alto. Massagens e rituais com óleos e argilas da região.
> [HORÁRIO_SPA] · com agendamento

> ### Yoga ao nascer do sol
> No deck da beira da falésia, quando o mar ainda está cinza e a névoa não foi embora.
> [DIAS_E_HORÁRIO]

> ### Piquenique na praia
> Uma toalha de linho na areia ao pé da falésia, cestos de palha e as frutas da estação. A gente leva e busca.
> [CONDIÇÃO]

> ### Pôr do sol na piscina
> Todos os dias, no mesmo lugar. Não precisa reservar.

**3. Chamada**
> Para agendar qualquer experiência, fale com a recepção antes ou durante a estadia.
> [Falar pelo WhatsApp]

Observação: a primeira versão dizia "Os jangadeiros da praia levam o barco…", o que afirma uma parceria com pescadores locais. Trocada pela versão neutra em 09/12/2026. Um hotel real que tenha a parceria pode voltar ao texto original.

---

### 4.5 Gastronomia (`/gastronomia`)

**SEO:** título `Gastronomia · ARÁ` · descrição `Cozinha de fogo e mar, com os ingredientes da costa de [UF].`

**1. Abertura** (imagem `restaurant-dusk`)
> # Cozinha de fogo e mar
> O que a costa oferece, preparado na brasa e servido sob a pérgola.

**2. Restaurante** (imagem `fire-kitchen`)
> ## [NOME_RESTAURANTE]
> O cardápio muda com o que chega. Peixe do dia assado na folha de bananeira, moqueca na panela de barro, mandioca, coco, caju, ervas do quintal. A cozinha é aberta e o fogo fica à vista.
> [HORÁRIO_RESTAURANTE] · aberto também para não hóspedes {opcional}

Nome aprovado: **Moquém** (valor de exemplo de `[NOME_RESTAURANTE]`).

**3. Café da manhã** (imagem `breakfast-tapioca`)
> ## Café da manhã
> Tapioca feita na hora, cuscuz, frutas da estação, bolo do dia, café coado. Servido junto à janela em arco, até tarde.
> [HORÁRIO_CAFÉ]

**4. Bar** (imagem `cocktail-caju`)
> ## Bar
> Drinques de caju, cajá e cachaça da região, na mureta de pedra, com o mar desfocado lá atrás.
> [HORÁRIO_BAR]

**5. Jantar a dois** {opcional} (imagem `table-by-the-sea`)
> ## Mesa no deck
> Uma mesa só, posta no deck ao pôr do sol, para duas pessoas. Com reserva.

**6. Nota**
> Restrições alimentares? Avise na reserva e a cozinha se organiza.

---

### 4.6 O Hotel (`/o-hotel`)

**SEO:** título `O Hotel · ARÁ` · descrição `Arquitetura de cal, arco e cobogó no alto de uma falésia de arenito.`

**1. Abertura** (imagem `hero-01-landscape`)
> # O ARÁ
> Um hotel que quase não aparece na paisagem.

**2. O lugar**
> ## A falésia
> O arenito ocre cai direto no mar. Lá em cima, a restinga, os coqueiros e os cajueiros cobrem tudo. Os pavilhões foram espalhados entre eles, baixos, para que a vista de quem chega pela praia continue sendo da falésia.

**3. A arquitetura** (imagem `facade-golden-hour` e `cobogo-light`)
> ## O arco
> O arco está em todo lugar: nas portas, nas janelas, nos corredores abertos para o mar. É a forma do nosso símbolo, um portal que emoldura o sol sobre o horizonte. Ao longo do dia, a sombra dele anda pelo chão e marca as horas.

**4. Os materiais** (imagens `detail-ceramics`, `detail-straw-weave`)
> ## Cal, pedra, barro e madeira
> Paredes de reboco de cal, pisos de arenito, cobogós de terracota, madeira de cumaru, linho cru e palha trançada. Materiais que esquentam com o sol e esfriam com a brisa, e que ficam mais bonitos com o tempo.

**5. Compromissos** {opcional, só com dados reais}
Seção reservada para práticas ambientais e sociais verificáveis (energia, água, contratação local, fornecedores). Fica desligada até haver informação real.

**6. Chamada**
> [Conhecer as suítes] [Reservar]

---

### 4.7 Contato (`/contato`)

**SEO:** título `Contato e como chegar · ARÁ` · descrição `Endereço, telefone e como chegar ao ARÁ, em [CIDADE], [UF].`

**1. Abertura**
> # Contato
> Para reservas, dúvidas ou pedidos especiais.

**2. Canais** (ícones `location`, `phone`, `message`, `mail`)
> [ENDEREÇO]
> [TELEFONE] · WhatsApp [WHATSAPP]
> [EMAIL]
> Atendimento: [HORÁRIO_ATENDIMENTO]

**3. Formulário**
Campos: Nome · E-mail · Telefone (opcional) · Assunto (Reserva / Eventos / Imprensa / Outro) · Mensagem.
Botão: **Enviar mensagem**.
Sucesso: "Mensagem recebida. Respondemos [PRAZO_RESPOSTA]." (o campo inclui a preposição, ex.: "em até 24 horas"; vazio: "Respondemos em breve.")
Erro: "Não foi possível enviar agora. Tente de novo ou escreva para [EMAIL]."

**4. Como chegar** (mapa + texto)
> ## Como chegar
> De avião: [AEROPORTO], a [DISTÂNCIA_AEROPORTO] do hotel. {Oferecemos transfer, com agendamento.}
> De carro: [INSTRUÇÕES_CARRO]. {Estacionamento no hotel.}

**5. Perguntas frequentes** (acordeão, ícone `plus`/`minus`)
| Pergunta | Resposta |
|---|---|
| Qual o horário de check-in e check-out? | Check-in a partir das [HORA_CHECKIN], check-out até as [HORA_CHECKOUT]. |
| O café da manhã está incluído? | [RESPOSTA] |
| Vocês aceitam crianças? | [POLÍTICA_CRIANÇAS] |
| Posso levar meu pet? | [POLÍTICA_PETS] |
| Há suíte adaptada? | [RESPOSTA_ACESSIBILIDADE] |
| Vocês oferecem transfer? | [RESPOSTA_TRANSFER] |
| Qual a política de cancelamento? | [POLÍTICA_CANCELAMENTO] |

Cada pergunta só aparece se a resposta estiver preenchida.

---

### 4.8 Reservar (`/reservar`)

Só existe se `[LINK_MOTOR_RESERVAS]` estiver vazio.

> # Reservar
> Escolha as datas e a suíte. Confirmamos a disponibilidade e o valor por e-mail em até [PRAZO_RESPOSTA].

Campos: Chegada · Saída · Hóspedes (adultos, crianças) · Suíte (Jardim / Mar / Villa / Sem preferência) · Nome · E-mail · Telefone · Pedidos especiais (opcional).
Botão: **Pedir reserva**.
Sucesso: "Pedido recebido. Em breve você recebe a confirmação em [e-mail informado]."
Nota abaixo do botão: "Este é um pedido. A reserva só fica garantida após a nossa confirmação."

---

### 4.10 Política de privacidade (`/privacidade`)

Escrita na subetapa 7.4 a partir do que os formulários coletam. O texto fica em `src/messages/pt.json` (`PrivacyPage`); responsável, CNPJ, endereço, e-mail para pedidos sobre dados e data da última revisão vêm da configuração (`legal`). Seções: quem cuida dos dados · quais dados · para que · base legal (LGPD, art. 7º) · compartilhamento (Resend, Vercel) · prazo · cookies (só o de idioma) · direitos (art. 18) e ANPD. Para um hotel real, revisar com um advogado.

### 4.9 Página não encontrada (`/404`)

> # Este caminho não leva a lugar nenhum.
> Mas a falésia continua lá.
> [Voltar ao início]

---

## 5. Textos de interface

| Onde | Texto |
|---|---|
| Botão principal | Reservar |
| Abrir / fechar menu (rótulo para leitor de tela) | Abrir menu / Fechar menu |
| Galeria | Foto anterior / Próxima foto |
| Vídeo do hero | Pausar vídeo / Reproduzir vídeo |
| Pular para o conteúdo | Pular para o conteúdo |
| Aviso de cookies | Usamos cookies para entender como o site é usado. [Aceitar] [Recusar] |
| Campo obrigatório | Preencha este campo. |
| E-mail inválido | Confira o e-mail. |
| Carregando | Enviando… |

---

## 6. Campos de configuração

Todos ficam num arquivo de configuração do site (definido na fase do Next.js). Nenhum é inventado.

| Grupo | Campos |
|---|---|
| Hotel | `[RAZÃO_SOCIAL]`, `[CNPJ]`, `[NÚMERO_SUITES]` |
| Endereço | `[ENDEREÇO]`, `[CIDADE]`, `[UF]`, coordenadas do mapa |
| Contato | `[TELEFONE]`, `[WHATSAPP]`, `[EMAIL]`, `[HORÁRIO_ATENDIMENTO]`, `[PRAZO_RESPOSTA]`, Instagram |
| Chegada | `[AEROPORTO]`, `[DISTÂNCIA_AEROPORTO]`, `[INSTRUÇÕES_CARRO]`, transfer (sim/não), estacionamento (sim/não) |
| Reserva | `[LINK_MOTOR_RESERVAS]`, `[HORA_CHECKIN]`, `[HORA_CHECKOUT]`, `[POLÍTICA_CANCELAMENTO]`, `[POLÍTICA_CRIANÇAS]`, `[POLÍTICA_PETS]` |
| Por categoria de suíte | nome, ordem, `[ÁREA]`, `[HÓSPEDES]`, cama, vista, banheira, `[PREÇO]` (opcional), fotos |
| Comodidades | liga/desliga cada item da lista de 4.2 |
| Experiências | liga/desliga cada uma, `[DURAÇÃO]`, `[CONDIÇÃO]`, `[NÍVEL]`, horários |
| Gastronomia | `[NOME_RESTAURANTE]`, horários do restaurante, café e bar, aberto a não hóspedes (sim/não) |

---

## 7. Fotos por página

Confere se a lista de fotos cobre o site:

| Página | Fotos | Situação |
|---|---|---|
| Início | hero-01, hero-02, hero-03, facade-golden-hour, suite-ocean-bedroom, suite-garden-living, villa-private-pool, jangada-sunset, cliff-walk, spa-treatment-room, yoga-deck-sunrise, restaurant-dusk | 7 prontas (hero-01 a 03, fachada, suite-ocean-bedroom, jangada, restaurante); as de suítes e experiências são P2/P3 |
| Suítes e categorias | suite-*, villa-private-pool | 1 pronta |
| Experiências | experiences/* | P2/P3 |
| Gastronomia | gastronomy/* | P1/P2/P3 |
| O Hotel | hero-01, facade-golden-hour, cobogo-light, detail-* | 2 prontas |
| Contato | mapa (sem foto) | — |

**Ajuste na prioridade:** a seção de Suítes da Home usa `suite-garden-living` e `villa-private-pool`, e a de Experiências usa `cliff-walk`, `spa-treatment-room` e `yoga-deck-sunrise`. Elas estão como P2/P3 no guia. Para a Home ficar completa, essas cinco sobem para P1, ou a Home mostra menos cards até elas existirem.
