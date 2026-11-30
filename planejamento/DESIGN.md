# DESIGN.md — LP BARBEARIA CARAPICUÍBA (Editorial Premium)

## Referências consultadas
- Repositório de origem: `lp-barbearia-carapicuiba` (conteúdo, informações).
- Template GALC Premium (`GALC-PREMIUM-WEB-ENGINE/TEMPLATES/premium`).
- Referências do segmento: `Referencias/barbearias-beleza-estetica-spas/`.

## Direção (recriação completa — v2)
A primeira versão (tema escuro, Syne/Manrope, cards com tilt) ficou "estranha" — principal causa: a foto de perfil do Instagram (150×150 px) era esticada para 400 px no hero, ficando borrada. Esta versão **muda tudo**:

- **Tema:** claro editorial (bone/off-white) em vez de escuro.
- **Cores:** verde da marca mantido como acento; fundo claro, texto tinta.
- **Tipografia:** **Fraunces** (serifada de display, itálico de destaque) + **Archivo** (corpo) — novas, diferentes de Inter/Space Mono e Syne/Manrope.
- **Layout:** hero editorial com foto grande (alta resolução) em moldura + badge; marquee; serviços em **lista numerada** (não cards); galeria em grid assimétrico; seções com índice 01–05.
- **Imagens:** hero usa `corte-cabelo-masculino.jpg` (800×1200); avatar 150×150 usado só em círculo de 44 px.

## Paleta
| Função | Cor | Uso |
|--------|-----|-----|
| Fundo (bone) | `#f4f1ea` | Fundo geral |
| Fundo alternado | `#ece7dc` | Faixas/marquee/serviços |
| Papel | `#ffffff` | Cards de avaliação |
| Tinta | `#14160f` | Texto, header, CTA final, footer |
| Tinta suave | `#3c4034` | Corpo |
| Mudo | `#6f7264` | Notas |
| Linha | `#ddd6c7` / `#c9c0ad` | Divisórias |
| Verde marca | `#4ade80` | Acento (marquee, estrelas) |
| Verde profundo | `#15803d` | Links, destaques, hover |
| Verde tinta | `#0f5132` | Rótulos |

## Tipografia
| Função | Fonte | Uso |
|--------|-------|-----|
| Display | `'Fraunces', serif` (500–700, itálico) | Títulos, números, destaque |
| Corpo | `'Archivo', sans-serif` | Parágrafos, menus, botões |

## Motion (GALC Premium)
- Hero em stagger (GSAP), reveal on scroll, marquee contínuo, botões magnéticos, scroll suave Lenis.
- `prefers-reduced-motion` desativa animações e mostra tudo visível.

## Justificativa
Tema claro + serifada editorial + lista de serviços + imagens corrigidas resultam numa peça de alto valor percebido, mantendo o verde da marca e atendendo ao pedido de "mudar tudo completamente".