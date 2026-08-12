# 📚 Minha Biblioteca

Projeto desenvolvido em **React com TypeScript** como atividade acadêmica para praticar integração com API, tipagem de dados e componentização.

A aplicação permite cadastrar, listar e remover livros utilizando uma API real através do **CrudCrud**.

## ✨ Funcionalidades

* Listar livros cadastrados
* Adicionar novos livros
* Informar título, autor e status de leitura
* Remover livros
* Identificar livros como:
  * Lido
  * Não lido
* Atualização da interface após operações na API

## 🧩 Componentes principais

A aplicação foi organizada nos seguintes componentes:

* `BookForm`: formulário responsável pelo cadastro de novos livros
* `BookList`: exibe a lista de livros cadastrados
* `BookItem`: representa individualmente cada livro e permite sua remoção

## 📂 Estrutura principal

```text
src/
├── components/
│   ├── BookForm.tsx
│   ├── BookItem.tsx
│   └── BookList.tsx
├── services/
│   └── bookApi.ts
├── types/
│   └── Book.ts
├── App.tsx
├── index.css
└── main.tsx
```

## 🔗 Integração com API

O projeto utiliza o serviço **CrudCrud** para realizar as operações:

* `GET` para listar os livros
* `POST` para adicionar um livro
* `DELETE` para remover um livro

## 💻 TypeScript

Foram utilizadas tipagens para:

* Estrutura dos livros
* Status de leitura
* Props dos componentes
* Estados do React
* Eventos de formulário
* Retornos das funções de integração com a API

## 🚀 Como executar

Clone o repositório:

```bash
git clone https://github.com/iiNATHALIASILVAii/catalogo-livros.git
```

Acesse a pasta do projeto:

```bash
cd catalogo-livros
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

Depois, acesse o endereço informado pelo Vite no terminal.

