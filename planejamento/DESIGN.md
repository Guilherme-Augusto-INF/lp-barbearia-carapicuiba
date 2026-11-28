# DESIGN.md — LP BARBEARIA CARAPICUIBA (Refonte)

## Referência estrutural
- Site de referência: https://dgbarbearia.pages.dev/ (DG Barbearia, Carapicuíba).
  - Estrutura aproveitada: header fixo com logo à esquerda, nav central, CTA WhatsApp à direita; hero com CTA e dados rápidos; seções Sobre / Serviços / Galeria / Avaliações / Onde estamos; CTA fixo de baixo; footer simples.
  - **Não se copia:** cores, formatação, tipografia, espaçamento, visual da DG. Apenas a ordem lógica das seções e componentes.

## Referência visual do Instagram (lpbarbeariacarapicuiba)
- Destaque visual: **verde 💚** (ex: "BRzinhos estilosos? Temos! 💚").
- Conteúdo: cortes masculinos, infantis, barba, bigode, bairro, clima de barbearia de bairro.
- Tom: direto, popular, acolhedor, "cada corte é feito com atenção aos detalhes".

## Identidade visual

### Paleta de cores
| Função | Cor | Uso |
|--------|-----|-----|
| Primária (fundo escuro) | `#0b0c0b` | Fundo geral, navegação |
| Secundária (superfície) | `#141614` | Cards, seções alternadas |
| Destaque (verde LP) | `#4ade80` | CTAs, destaques, texto de ênfase |
| Destaque escuro (hover) | `#22c55e` | Hover de botões e links |
| Texto principal | `#f1f5f1` | Títulos e corpo em fundo escuro |
| Texto secundário | `#a7b3a8` | Legendas, subtítulos, dados |
| Texto mudo | `#6b7a6c` | Notas, rodapés, textos pequenos |
| Borda | `#2d332e` | Divisórias, cards, inputs |
| Fundo claro (seção alternativa) | `#0f130f` | Seções em contraste suave |

### Tipografia
| Função | Fonte | Uso |
|--------|-------|-----|
| Títulos | `'Segoe UI', system-ui, sans-serif` (negrito) | Cabeçalhos, seções |
| Corpo | `'Segoe UI', system-ui, sans-serif` | Parágrafos, listas |
| Números de seção | `'Courier New', monospace` | "01", "02" nos serviços (estilo referência, mas próprio) |

### Elementos visuais
- **Fundos:** tons muito escuros de verde/preto para evocar barbearia moderna e sóbria.
- **Bordas e arredondamentos:** bordas finas (`#2d332e`), arredondamento médio (10–14 px) em cards e botões.
- **Sombras:** suaves, pretas com baixa opacidade.
- **Ícones:** SVG inline (navalha, tesoura, telefone, WhatsApp, mapa, estrela, relógio).
- **Fotografias:** cortes, barbas, ambiente da barbearia. Composições CSS com gradientes verde-escuro quando não houver imagem própria.
- **Botões:** verde LP (`#4ade80`) com texto preto (CTA primário); borda verde com texto branco (secundário).

### Dimensões e formatos
- Largura máxima do conteúdo: `1100px`
- Espaçamento seções: `80px` vertical, `20px` horizontal
- Hero: `min-height: 85vh`
- Galeria: imagens quadradas, `object-fit: cover`

### Responsividade
- **Smartphones:** coluna única, menu hambúrguer, hero empilhado, fontes menores.
- **Tablets:** duas colunas para serviços e galeria.
- **Desktops:** grade completa, hero com conteúdo ao lado ou centralizado, navegação fixa.

### Identidade da marca
- Personalidade: barbearia de bairro, acolhedora, direta, atendimento por ordem de chegada, capricho.
- Tom de voz: concreto, comercialmente claro, sem texto genérico de IA.
