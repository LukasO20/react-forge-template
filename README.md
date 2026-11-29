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

As rotas são definidas manualmente em `app/routes/index.tsx` com a API code-based do TanStack Router. Cada página pode ficar em seu próprio módulo e ser importada nesse arquivo; as definições de rota ficam privadas e a árvore é exportada como `routeTree`.

- `app/routes/__root.tsx` define o layout compartilhado.
- `app/routes/index.tsx` registra as rotas e exporta a árvore usada pelo router.
- Para adicionar uma rota, crie uma rota com `createRoute` e inclua-a em `rootRoute.addChildren([...])`.

O ponto de entrada da aplicação é `app/main.tsx`, e a configuração do Vite fica em `vite.config.ts`.
