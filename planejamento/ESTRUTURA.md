# ESTRUTURA.md — LP BARBEARIA CARAPICUÍBA (GALC Premium)

## Página
Landing page única com navegação por âncoras e scroll suave (Lenis).

## Seções (ordem de renderização)
1. **Header fixo** — logo "LP Barbearia", nav (Sobre, Serviços, Galeria, Avaliações, Onde estamos), CTA WhatsApp.
2. **Hero** — badge "Barbearia de bairro · Carapicuíba", título em linhas animadas, subtítulo, linha de dados rápidos (endereço, telefone, horário), CTAs (WhatsApp + Sobre), imagem de perfil, scroll indicator.
3. **Sobre** — texto institucional + diferenciais (01 ordem de chegada, 02 corte/barba/bigode, 03 ambiente de bairro).
4. **Serviços** — cards 01 Cabelo, 02 Barba, 03 Bigode, 04 Corte Infantil (valores sob consulta, link Agendar).
5. **Galeria** — grade de imagens + link Instagram.
6. **Avaliações** — nota 5,0, filtros por tema, cards de avaliação.
7. **Onde estamos** — endereço, horários, contato, mapa, botões Traçar rota / WhatsApp.
8. **CTA final** — chamada de conversão por WhatsApp.
9. **Footer** — logo, navegação, contato, CNPJ, copyright.

## Componentes reutilizáveis
- Botão (primário verde gradiente, ghost/borda)
- Card de serviço (tilt + reveal)
- Card de avaliação
- Item de contato
- Section wrapper com reveal

## Integrações
- WhatsApp: `https://wa.me/5517996262730`
- Instagram: https://www.instagram.com/lpbarbeariacarapicuiba/
- Google Maps: embed por coordenadas
- E-mail: lpbarbeiacarapicuiba@outlook.com

## Arquitetura técnica
- `src/index.html`, `src/css/style.css`, `src/js/main.js`
- GSAP + ScrollTrigger + Lenis via CDN (progressivo; site funciona sem eles)
- Fontes Syne + Manrope via Google Fonts
- Imagens locais em `assets/images/`