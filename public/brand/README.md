# ARÁ — Marca

Símbolo aprovado: **Portal**, um arco de arquitetura orgânica que emoldura o sol sobre o horizonte.
Nome: Cormorant Garamond Regular, vetorizado. Descritor: Manrope Medium, vetorizado.
Todos os SVG são gerados por `brand-exploration/tools/build-brand.js`. Altere o script e gere de novo em vez de editar os arquivos à mão.

## Arquivos

| Pasta | Arquivo | Uso |
|---|---|---|
| logos/ | `ara-horizontal-*` | Assinatura principal: cabeçalho do site, documentos, e-mail |
| logos/ | `ara-vertical-*` | Espaços quadrados ou altos: capas, redes sociais, sinalização |
| logos/ | `ara-institutional-*` | Assinatura institucional com o slogan: papelaria, apresentações, encerramentos |
| logos/ | `ara-wordmark-*` | Só o nome, quando o símbolo já aparece por perto ou há pouco espaço |
| logos/ | `ara-wordmark-tagline-*` | Nome com o descritor, sem símbolo |
| logos/png/ | `*@2x.png` | Onde SVG não funciona (assinatura de e-mail, alguns editores) |
| symbols/ | `ara-symbol-{forest,linen,clay,sand}` | Símbolo mestre, de 40 px para cima |
| symbols/ | `ara-symbol-small-*` | Símbolo reduzido (grade de 32 px, sem reflexo), de 16 a 40 px |
| symbols/ | `ara-symbol-tile` | Símbolo reduzido sobre placa Forest |
| favicon/ | `favicon.svg` | Favicon que troca de cor sozinho: Forest no tema claro, Linen no escuro |
| favicon/ | `favicon.ico` | 16, 32 e 48 px, para navegadores antigos |
| favicon/ | `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png` | iOS, Android e manifesto PWA |

| patterns/ | `ara-pattern-{cobogo,arcada,horizonte,sol}-{forest,linen,clay}` | Módulos que se repetem sem emenda (traço de 1 px). Tamanho do módulo no CSS: cobogó 64×80, arcada 40×60, horizonte 40×48, sol 72×72, ou proporcional |
| patterns/ | `preview-*.png` | Prévias para conferir a repetição. Não use no site |
| elements/ | `ara-divider-horizon-*` | Divisória de seção: horizonte com o sol ao centro |
| elements/ | `ara-sun-mark-*` | Ornamento compacto: sol, horizonte e reflexo |
| elements/ | `ara-arch-outline-*` | Moldura em arco (contorno) |
| elements/ | `ara-arch-mask.svg` | Máscara em arco para recortar fotos (`mask-image` ou `clip-path`) |

Padrões e elementos são gerados por `brand-exploration/tools/build-patterns.js`.

Ícones de interface e comodidades ficam em `public/icons/` (ver o README de lá), gerados por `brand-exploration/tools/build-icons.js`.

Sufixos de cor: `-forest` em fundos claros (Linen, Sand, fotos claras); `-linen` em fundos escuros (Forest, Foliage, fotos escuras).

## Regras de uso

- **Área de proteção:** deixe livre ao redor da assinatura, no mínimo, a altura das maiúsculas de "ARÁ" (x).
- **Tamanhos mínimos (recomendação):** horizontal com 160 px de largura ou 40 mm; vertical com 96 px ou 24 mm; símbolo mestre com 40 px. Abaixo disso, use o símbolo reduzido.
- **Cor:** a assinatura é sempre de uma só cor (Forest ou Linen). Clay e Sand servem apenas para o símbolo sozinho, como elemento gráfico.
- **Não fazer:** distorcer, girar, aplicar sombra, contorno ou gradiente, mudar a fonte, separar o acento do Á, reposicionar o símbolo ou colocar sobre fotos sem contraste suficiente.

## Integração com o Next.js

Os ícones do site ficam em `src/app/`, copiados de `favicon/`: `favicon.ico`, `icon.svg` (de `favicon.svg`) e `apple-icon.png` (de `apple-touch-icon.png`). Se a marca for gerada de novo, copie os três outra vez. Os ícones 192 e 512 entram no manifesto (subetapa 7.5).
