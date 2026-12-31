# Site da Bianca Santos

React, Tailwind CSS e Framer Motion.

## Rodar no computador

    npm install
    npm run dev

`npm run build` gera a pasta `dist`, pronta para qualquer hospedagem (Lovable, Vercel, Netlify, HostGator).

## O que editar

Tudo fica no topo de `src/App.jsx`:

- `CONTATO`: WhatsApp, YouTube e Instagram
- `PARTNERS_AND_EVENTS`: nomes do letreiro
- `SERVICOS`: textos dos cards e mensagem de cada WhatsApp
- `VIDEOS_DATA`: códigos dos vídeos e links dos Reels
- `PHOTOS_DATA`: fotos (coloque os arquivos em `public/fotos`)
- `SOBRE`: retrato e biografia
- `NUMEROS`: anos de carreira, palcos e alunos aparecem quando "valor" for preenchido

## Publicação

A branch `main` guarda o código. A branch `gh-pages` guarda o site pronto, servido pelo GitHub Pages.
Para trocar o domínio: mude `VITE_SITE` em `.env` e o arquivo `public/CNAME`, gere de novo com `npm run build` e copie `dist` para `gh-pages`.
