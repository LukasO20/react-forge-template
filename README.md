# React Forge

Base de aplicação React com Vite, TypeScript e TanStack Router.

## Começar

```bash
npm install
npm run dev
```

O Vite mostra o endereço local no terminal. Para validar a versão de produção e os tipos:

```bash
npm run build
npm run typecheck
npm run lint
```

## Rotas

Crie os arquivos de rota em `app/routes`. O TanStack Router gera `app/routeTree.gen.ts` durante o desenvolvimento e o build; esse arquivo é automático e não deve ser editado manualmente.

- `app/routes/__root.tsx` define o layout compartilhado.
- `app/routes/index.tsx` define a página inicial (`/`).
- Arquivos como `app/routes/about.tsx` criam a rota `/about`.

O ponto de entrada da aplicação é `app/main.tsx`, e a configuração do Vite fica em `vite.config.ts`.
