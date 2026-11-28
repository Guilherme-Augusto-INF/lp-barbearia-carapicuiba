# ESTRUTURA.md — LP BARBEARIA CARAPICUIBA (Refonte)

## Páginas
Landing page única com navegação por âncoras (scroll). Estrutura baseada na ordem lógica da referência DG Barbearia, com identidade própria.

## Seções (ordem de renderização)

1. **Header / Navegação fixa**
   - Logo: "LP BARBEARIA"
   - Links: Sobre | Serviços | Galeria | Avaliações | Onde estamos
   - CTA fixo: WhatsApp ("Agendar / Falar pelo WhatsApp")

2. **Hero**
   - Badge: "Barbearia de bairro · Carapicuíba"
   - Título principal
   - Subtítulo
   - Linha de contato rápida: endereço | telefone | WhatsApp | horário
   - CTA primário (WhatsApp) + CTA secundário (sobre)
   - Imagem/ilustração ao lado

3. **Sobre**
   - Título: "Sobre a casa"
   - Texto institucional
   - Diferenciais numerados (01 Atendimento por ordem de chegada; 02 Corte, barba e bigode; 03 Ambiente de bairro)

4. **Serviços**
   - Título: "O que a gente faz"
   - Nota: "Valores sob consulta. Chame no WhatsApp para combinar."
   - Cards numerados: 01 Cabelo | 02 Barba | 03 Bigode | 04 Corte Infantil
   - Cada card com descrição e link "Agendar ↗"

5. **Galeria**
   - Título: "Galeria"
   - Subtítulo: "Cortes, barbas e o clima da casa."
   - Grade de imagens (placeholders até fotos reais)
   - Link "Ver no Instagram ↗"

6. **Avaliações**
   - Título: "O que nossos clientes dizem"
   - Média de estrelas + total no Google
   - Lista de avaliações pré-colocadas (autor, estrelas, comentário)
   - Filtros por tema (opcional): Todas / Atendimento / Ambiente / Cortes
   - Link "Ver todas no Google ↗"

7. **Onde estamos**
   - Título: "Onde a gente te espera"
   - Endereço completo
   - Horários (Seg-Sex, Sab, Dom)
   - Contato: WhatsApp, telefone, Instagram
   - Botões: Traçar rota | Chamar no WhatsApp
   - Nota: horários confirmados no Google Meu Negócio

8. **CTA fixo inferior (antes do footer)**
   - "Bora marcar seu horário? Chame no WhatsApp, escolha o serviço e venha."
   - Botão WhatsApp + telefone

9. **Footer**
   - Logo, links rápidos, redes sociais, CNPJ, copyright, créditos de fotos

## Componentes reutilizáveis
- Botão (primário verde, secundário branco/borda)
- Card de serviço (com número 01, 02...)
- Card de avaliação
- Item de contato (ícone + texto)
- Seção wrapper

## Formulários
- Sem formulário de e-mail. O contato é feito diretamente pelo WhatsApp (CTA e botões).
- Clique em "Agendar" ou "Chamar no WhatsApp" abre `https://wa.me/<telefone>?text=<mensagem>`.

## Links e integrações
- WhatsApp: `https://wa.me/5517996262730` (DDD 17 conforme CNPJ; a confirmar)
- Instagram: https://www.instagram.com/lpbarbeariacarapicuiba/
- Google Maps: embed com endereço (chave dummy, a substituir)
- E-mail: lpbarbeiacarapicuiba@outlook.com
- Telefone: (17) 99626-2730

## Fluxo de navegação
- Usuário chega → Hero com CTA WhatsApp → Serviços (entende o que oferece) → Galeria (confiança visual) → Avaliações (prova social) → Onde estamos (endereço, horário, rota) → CTA inferior (converte via WhatsApp).

## Arquitetura técnica
- HTML5 semântico, CSS com variáveis, JS leve
- Sem dependências externas (fontes system, ícones SVG inline)
- Arquivos: `src/index.html`, `src/style.css`, `src/script.js`
