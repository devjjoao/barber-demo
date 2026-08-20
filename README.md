# Barbearia Prime — Landing Page

Landing page moderna e responsiva para barbearia, construída com Next.js (App Router), Tailwind CSS e JavaScript puro (sem TypeScript).

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Estrutura

```
app/
  layout.js        -> layout raiz e metadata (SEO)
  page.js           -> monta a página juntando os componentes
  globals.css        -> import de fontes + diretivas Tailwind
components/
  Navbar.js          -> menu fixo com logo, links e botão "Agendar"
  Hero.js            -> seção principal com CTA para WhatsApp
  Services.js        -> cards de serviços (corte, barba, etc)
  About.js            -> texto institucional + imagem
  Gallery.js          -> grid de 6 imagens
  Testimonials.js    -> depoimentos com estrelas
  CTAFinal.js        -> chamada final para agendamento
  Footer.js           -> endereço, telefone, Instagram e horário
lib/
  data.js             -> conteúdo centralizado (links, serviços, imagens, depoimentos)
```

## O que personalizar antes de publicar

1. **WhatsApp**: troque o número em `lib/data.js` (`WHATSAPP_LINK`) pelo número real, no formato `55DDDNUMERO`.
2. **Imagens**: todas as imagens (hero, sobre, galeria) são placeholders do Unsplash. Substitua pelas fotos reais da barbearia em `lib/data.js` e nos componentes `Hero.js`/`About.js`.
3. **Endereço, telefone, Instagram e horário**: edite diretamente em `components/Footer.js`.
4. **Preços e serviços**: edite o array `SERVICES` em `lib/data.js`.
5. **Depoimentos**: edite o array `TESTIMONIALS` em `lib/data.js`.
6. **Cores**: a paleta (preto, branco, dourado) está definida em `tailwind.config.js` na chave `gold`. Ajuste os tons se quiser um dourado diferente.

## Tecnologias

- Next.js 14 (App Router)
- Tailwind CSS
- lucide-react (ícones)
- JavaScript (sem TypeScript)
