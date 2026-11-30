# LP Barbearia Carapicuíba — Editorial Premium (GALC Premium)

Landing page premium (modalidade **GALC Premium**) da **LP Barbearia Carapicuíba**, recriada a partir do repositório `lp-barbearia-carapicuiba`. Esta é a **v2 — recriação completa**.

## O que mudou (v2)
- **Tema claro editorial** (bone/off-white) no lugar do tema escuro.
- **Cores:** verde da marca mantido como acento; fundo claro + texto tinta.
- **Fontes novas:** `Fraunces` (display serifada) + `Archivo` (corpo).
- **Layout novo:** barra de aviso, hero editorial com foto grande, marquee, serviços em lista numerada, galeria assimétrica, seções 01–05.
- **Imagens corrigidas:** hero usa foto 800×1200 (alta resolução); avatar 150×150 só em círculo pequeno (antes era esticado e borrado).
- **Motion:** GSAP + ScrollTrigger, Lenis, botões magnéticos, reveal; respeita `prefers-reduced-motion`.

## Estrutura
```
lp-barbearia-premium/
├── planejamento/        ← PRD, DESIGN, ESTRUTURA, CONTEUDO
├── assets/images/       ← fotos (do repositório de origem)
├── css/style.css
├── js/main.js
├── index.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Stack
HTML5 + CSS3 + JavaScript (vanilla). GSAP + ScrollTrigger + Lenis via CDN (progressivo — funciona sem eles). Fontes Fraunces + Archivo via Google Fonts.

## Contato do negócio
- Av. Dr. Eduardo Cunha de Abreu, 1455, Vila Municipal — Carapicuíba/SP · CEP 06328-330
- WhatsApp: (17) 99626-2730
- Instagram: @lpbarbeariacarapicuiba
- CNPJ: 68.446.362/0001-44

## Como visualizar
Abra `index.html` no navegador. Para testar animações de scroll, sirva via HTTP (ex.: `npx serve .`).

## Deploy
Cloudflare Pages (build command vazio, output dir raiz `.`).

## Pendências antes de publicar
- Confirmar DDD do WhatsApp (CNPJ aponta 17; Carapicuíba é 11).
- Confirmar preços, horários e avaliações reais do Google Meu Negócio.
- Substituir fotos por imagens próprias do negócio, se preferir.