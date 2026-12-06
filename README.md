# 🎁 Wishlist Frontend (`wishlist-frontend`)

![Vue.js](https://img.shields.io/badge/Vue.js-%2335495E.svg?style=for-the-badge&logo=vue.js&logoColor=%234FC08D)
![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-%23CC6699.svg?style=for-the-badge&logo=sass&logoColor=white)
![Status](https://img.shields.io/badge/Status-Concluído-brightgreen?style=for-the-badge)

Uma aplicação frontend moderna desenvolvida em **Vue 3** com **Vite** e **Sass** focada no gerenciamento de listas de desejos (wishlists), oferecendo navegação fluida, formulários de itens e consumo de API.

---

## 🎯 Qual problema resolve?
Manter listas de desejos e presentes organizadas de forma digital e acessível muitas vezes carece de interfaces dedicadas e responsivas. Este projeto resolve essa necessidade ao fornecer uma aplicação web componentizada e leve para cadastrar, detalhar e gerenciar itens desejados.

---

## 🚀 Funcionalidades

* **Gerenciamento de Lista:** Visualização interativa dos itens na wishlist (`Wishlist.vue`).
* **Detalhes do Item:** Página dedicada para conferir informações aprofundadas de cada produto ou desejo (`ItemDetails.vue`).
* **Formulários Dinâmicos:** Telas para adição e edição de novos elementos na lista (`ItemForm.vue`).
* **Requisições Modulares:** Integração simplificada com backends utilizando composables dedicados (`useAxios.js`).
* **Estilização Customizada:** Uso de Sass e design tokens para padronização visual (`_tokens.scss`, `main.scss`).

---

## 📂 Estrutura do Repositório

* `wishlist-frontend/`
  * `src/`
    * `components/` — Componentes reutilizáveis (`WishlistItem.vue`)
    * `views/` — Páginas principales (`Wishlist.vue`, `ItemDetails.vue`, `ItemForm.vue`)
    * `composables/` — Funções de lógica reutilizável (`useAxios.js`)
    * `router/` — Configuração de rotas de navegação (`index.js`)
    * `styles/` — Folhas de estilo SCSS e design tokens (`main.scss`, `_tokens.scss`)
    * `App.vue`, `main.js`
  * `public/` — Arquivos estáticos e favicon
  * `package.json`, `vite.config.js`, `.env.example`[cite: 15]

---

## 🛠️ Como Usar

### Pré-requisitos
* Ter o **Node.js** e o **npm** instalados na sua máquina.

### Passo a passo

1. Baixe e descompacte o arquivo do projeto.
2. Abra o terminal na pasta raiz (`wishlist-frontend/`).
3. Instale as dependências:
   ```bash
   npm install
