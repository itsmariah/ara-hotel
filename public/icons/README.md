# ARÁ — Ícones

35 ícones de linha, gerados por `brand-exploration/tools/build-icons.js`. Altere o script e gere de novo em vez de editar os arquivos à mão. Prévia: `brand-exploration/previews/icons-preview.png`.

## Desenho

- **Grade:** 24 × 24, área útil de 3 a 21.
- **Traço:** 1,25, pontas e cantos arredondados. Sem preenchimento, exceto pontos e o meio sol.
- **Formas da marca:** o arco do Portal (vista para o mar, estacionamento), o horizonte com meio sol (vista para o mar, pôr do sol) e as ondas (piscina).
- **Cor:** `currentColor`. O ícone herda a cor do texto, então não há versões por cor: use `color: var(--forest)`, `--linen` ou `--clay` no CSS.

## Tamanhos

- **24 px:** tamanho padrão, ao lado de texto de 14 a 18 px.
- **20 px:** mínimo. Abaixo disso o traço some.
- **32 a 48 px:** destaques (lista de comodidades de uma suíte). Mantenha o traço proporcional (não use `vector-effect`).

## Uso

Arquivo avulso: `public/icons/ara-icon-{nome}.svg`.

Sprite (um pedido só para todos):

```html
<svg width="24" height="24" aria-hidden="true"><use href="/icons/sprite.svg#ara-icon-bed"/></svg>
```

Ícone ao lado de texto leva `aria-hidden="true"`. Ícone sozinho num botão leva `aria-label` no botão (ex.: "Abrir menu").

## Lista

| Grupo | Ícones |
|---|---|
| Interface | `menu`, `close`, `arrow-left`, `arrow-right`, `chevron-down`, `plus`, `minus`, `check`, `play`, `pause` |
| Contato | `location`, `phone`, `mail`, `message`, `calendar`, `clock`, `key` |
| Hospedagem | `bed`, `guests`, `area`, `sea-view`, `bathtub`, `air-conditioning`, `wifi` |
| Comodidades | `pool`, `breakfast`, `restaurant`, `bar`, `spa`, `parking`, `transfer`, `pet-friendly`, `accessibility` |
| Experiências | `sunset`, `boat` |

**Redes sociais** (Instagram, WhatsApp etc.) não fazem parte do conjunto: use os símbolos oficiais de cada marca, conforme as regras delas, na mesma cor e tamanho.
