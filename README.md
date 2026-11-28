# LP Barbearia Carapicuíba — Landing Page (Refonte)

Landing page profissional, responsiva e focada em conversão para a **LP Barbearia Carapicuíba**, desenvolvida no protocolo GALC Sites. Estrutura inspirada na DG Barbearia (referência https://dgbarbearia.pages.dev/), mas com **identidade visual própria baseada no Instagram da LP** (@lpbarbeariacarapicuiba): verde 💚 como cor de destaque, fundo escuro, atendimento por ordem de chegada.

## Informações do negócio (base de pesquisa)
- **Nome:** LP BARBEARIA CARAPICUIBA
- **CNPJ:** 68.446.362/0001-44 (ativo desde 29/07/2026)
- **Sócio-administrador:** Paulo Garcia Duarte Netto
- **Endereço:** Avenida Dr. Eduardo Cunha de Abreu, 1455, Loja 12, Vila Municipal, Carapicuíba - SP, CEP 06328-330
- **WhatsApp / Telefone:** (17) 99626-2730 (conforme CNPJ — confirmar DDD com o cliente)
- **E-mail:** lpbarbeiacarapicuiba@outlook.com
- **Instagram:** https://www.instagram.com/lpbarbeariacarapicuiba/
- **Preço referência (Instagram):** Corte/Barba R$40,00
- **Horário (Instagram):** Seg–Sex 9h–21h / Sab 9h–20h / Dom 9h–18h
- **Modalidade:** Atendimento por ordem de chegada (não é hora marcada)
- **CNAE:** 9602501 — Cabeleireiros, manicure e pedicure

## Estrutura do projeto
```
lp_barbeariacarapicuiba/
├── planejamento/
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── ESTRUTURA.md
│   └── CONTEUDO.md
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
└── src/
    ├── index.html
    ├── style.css
    └── script.js
```

## Páginas e seções
Landing page única com navegação por âncoras:
1. Header fixo (logo, navegação, CTA WhatsApp)
2. Hero (badge, título, linha de contato rápida, CTA WhatsApp)
3. Sobre a casa (texto institucional + 3 diferenciais numerados)
4. O que a gente faz (serviços numerados 01-04 com link Agendar)
5. Galeria (grade de imagens + link Instagram)
6. Avaliações (média 5,0 + 5 avaliações pré-colocadas + filtros por tema)
7. Onde estamos (endereço, horários, contatos, mapa, traçar rota / WhatsApp)
8. CTA fixo inferior (Bora marcar seu horário?)
9. Footer

## Como visualizar
Abra `src/index.html` em qualquer navegador moderno. Não requer servidor, build ou dependências externas.

## Pendências antes de publicar
- Substituir placeholders da galeria por fotos reais do Instagram/negócio.
- Confirmar DDD do WhatsApp (CNPJ aponta 17; Carapicuíba é 11).
- Inserir chave oficial da API do Google Maps no iframe.
- Atualizar média de estrelas e total de avaliações com dados atuais do Google Meu Negócio.
- Confirmar preços (Instagram aponta R$40,00 corte/barba) e horários exatos.
