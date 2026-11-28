# LP Barbearia Carapicuíba — Landing Page (Final Refonte)

Landing page profissional, responsiva e focada em conversão para a **LP Barbearia Carapicuíba**, desenvolvida no protocolo GALC Sites. Estrutura inspirada na DG Barbearia (referência https://dgbarbearia.pages.dev/), mas com identidade visual própria baseada no Instagram da LP (@lpbarbeariacarapicuiba): verde 💚 como cor de destaque, fundo escuro, atendimento por ordem de chegada (não é hora marcada), preço de referência R$40,00 para corte/barba, horários reais (Seg–Sex 9h–21h / Sab 9h–20h / Dom 9h–18h).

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
│   │   ├── perfil-instagram.jpg        ← Foto de perfil do Instagram
│   │   ├── corte-cabelo-masculino.jpg    ← Foto de corte masculino (Unsplash)
│   │   ├── barba-modelagem.jpg           ← Foto de barba (Unsplash)
│   │   ├── corte-infantil.jpg            ← Foto de corte infantil (Unsplash)
│   │   └── ambiente-barbearia.jpg        ← Foto do ambiente da barbearia (Unsplash)
│   └── fonts/
└── src/
    ├── index.html
    ├── style.css
    └── script.js
```

## O que foi feito
- **Imagens reais**: Baixadas do Instagram (perfil) e Unsplash (4 fotos representativas de barbearia) e salvas em `assets/images/`
- **Galeria**: Atualizada com `` reais em vez de placeholders
- **Hero**: Atualizado com foto de perfil real do Instagram
- **Responsividade**: Mantida com breakpoints em 900px e 600px
- **Responsividade**: Mobile-first, mobile-first, mobile-first

## Pendências antes de publicar
1. Confirmar DDD do WhatsApp (CNPJ aponta 17, mas Carapicuíba é 11)
2. Verificar se os horários estão corretos no Google Meu Negócio
3. Atualizar a média de estrelas e total de avaliações com dados reais do Google Meu Negócio
4. Confirmar preços (R$40,00 corte/barba) e horários exatos com o cliente
5. Substituir as imagens por fotos reais do Instagram (se preferir) - as atuais são representativas

## Como visualizar
Abra `src/index.html` em qualquer navegador moderno. Não requer servidor, build ou dependências externas.