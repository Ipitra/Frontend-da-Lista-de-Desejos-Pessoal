# Personal Wishlist — Frontend

SPA em Vue 3 + Vite que consome a [Personal Wishlist API](.) para gerenciar
uma lista de desejos pessoal: listar, visualizar, criar, editar e excluir
itens, além de marcá-los como comprados.

## Stack

- Vue 3 (`<script setup>`, Single File Components)
- Vite
- Vue Router 4
- Axios (via composable dedicado `useAxios`)
- SASS

## Pré-requisitos

- Node.js 18+
- O backend **Personal Wishlist API** rodando localmente (veja o README do
  próprio backend). Por padrão ele sobe em `http://127.0.0.1:5000`.

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de ambiente de exemplo e ajuste se necessário:

   ```bash
   cp .env.example .env
   ```

   `.env` deve conter:

   ```
   VITE_API_BASE_URL=http://127.0.0.1:5000/api
   ```

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   A aplicação sobe por padrão em `http://localhost:5173`.

## Estrutura

```text
src/
  App.vue                  Componente raiz com <router-view>
  main.js                  Ponto de entrada, inicializa Vue + Router
  router/index.js          Rotas da aplicação
  composables/useAxios.js  Instância Axios configurada via env vars
  components/
    WishlistItem.vue       Card reutilizável de um item na lista
  views/
    Wishlist.vue            Lista completa de itens (/)
    ItemDetails.vue         Detalhes de um item (/item/:id)
    ItemForm.vue             Criação (/add) e edição (/edit/:id)
  styles/
    _tokens.scss            Tokens de cor/tipografia/espaçamento
    main.scss                Estilos globais e componentes de UI compartilhados
```

## Rotas

| Caminho      | View            | Descrição                          |
| ------------ | --------------- | ----------------------------------- |
| `/`          | `Wishlist`      | Lista todos os itens                |
| `/item/:id`  | `ItemDetails`   | Detalhes e alternância de "comprado"|
| `/add`       | `ItemForm`      | Formulário de criação               |
| `/edit/:id`  | `ItemForm`      | Formulário de edição (pré-preenchido)|
