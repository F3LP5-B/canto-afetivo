# Para Marcela

## Rodar (precisa do Node.js)
    npm install
    npm run dev

## Adicionar fotos
Coloque em `src/fotos/` (jpg, png ou webp; fotos HEIC precisam ser convertidas).
A ordem segue o nome do arquivo: 01-..., 02-..., 03-...
A foto da abertura é `src/capa.jpg`.

## Publicar
Suba no GitHub (repositório privado) e importe na Vercel. Cada push atualiza o site.
Também dá para rodar `npm run build` e arrastar a pasta `dist` para o Netlify.
O texto da carta está em `index.html` e os recados em `src/main.ts`.
