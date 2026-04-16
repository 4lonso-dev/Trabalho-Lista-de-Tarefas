# 📋 API de Tarefas

API REST para gerenciamento de tarefas, construída com Node.js puro e PostgreSQL via Prisma ORM, conectada ao Supabase.

---

## 📌 Descrição do Projeto

Uma API de CRUD completo para tarefas (Tasks), sem frameworks externos como Express. Toda a lógica de roteamento, parsing de requisições e respostas foi implementada manualmente usando o módulo nativo `http` do Node.js. Os dados são persistidos em um banco PostgreSQL hospedado no Supabase, acessado via Prisma ORM.

---

## 🛠 Tecnologias Utilizadas

- **Node.js** — servidor HTTP nativo (sem Express)
- **Prisma ORM v5** — acesso ao banco de dados
- **PostgreSQL** — banco de dados relacional
- **Supabase** — hospedagem do banco de dados na nuvem
- **dotenv** — gerenciamento de variáveis de ambiente

---

## ⚙️ Configuração do Ambiente

1. Clone o repositório ou extraia os arquivos do projeto.

2. Na raiz do projeto, crie um arquivo `.env` com as seguintes variáveis (substitua pelos valores do seu projeto no Supabase):

```env
DATABASE_URL="postgresql://usuario:senha@host:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://usuario:senha@host:5432/postgres"
```

> As duas URLs estão disponíveis no painel do Supabase em **Project Settings → Database → Connection string**.

---

## 📦 Instalação

Com o Node.js instalado, rode na raiz do projeto:

```bash
npm install
```

Em seguida, gere o Prisma Client:

```bash
npx prisma generate
```

Depois, crie as tabelas no banco de dados com a migration:

```bash
npx prisma migrate dev --name init
```

---

## ▶️ Execução

```bash
node App.js
```

O servidor iniciará na porta `3000`. Você verá no terminal:

```
O servidor está rodando!!
```

---

## 🔌 Endpoints da API

| Método | Rota            | Descrição                  |
|--------|-----------------|----------------------------|
| GET    | /tarefas        | Lista todas as tarefas     |
| POST   | /tarefas        | Cria uma nova tarefa       |
| GET    | /tarefas/:id    | Busca uma tarefa por ID    |
| PUT    | /tarefas/:id    | Atualiza uma tarefa        |
| DELETE | /tarefas/:id    | Remove uma tarefa          |

### Exemplos de Body

**POST /tarefas**
```json
{
  "nomeTarefa": "Estudar Node.js"
}
```

**PUT /tarefas/:id**
```json
{
  "nomeTarefa": "Estudar Node.js avançado",
  "completed": true
}
```

---

## 🧠 Explicação da Solução

O projeto foi estruturado seguindo o padrão **MVC (Model, View, Controller)**:

```
Servidor/
├── App.js                  # Entrada do servidor HTTP
├── .env                    # Variáveis de ambiente
├── prisma/
│   └── schema.prisma       # Definição do modelo de dados
└── src/
    ├── controller/
    │   └── TarefaController.js   # Lógica de cada requisição
    ├── model/
    │   └── TarefaModel.js        # Estrutura da tarefa
    ├── routes/
    │   └── TarefaRoutes.js       # Roteamento manual por URL e método HTTP
    ├── services/
    │   ├── TarefaServices.js     # Regras de negócio e acesso ao banco
    │   └── prismaClient.js       # Instância do Prisma Client
    └── generated/
        └── prisma/               # Client gerado pelo Prisma
```

**Como o roteamento funciona:** como o projeto não usa Express, o `TarefaRoutes.js` verifica manualmente a `url` e o `method` de cada requisição recebida e chama o controller correspondente.

**Como o banco é acessado:** o `TarefaServices.js` usa o Prisma Client para fazer operações no PostgreSQL do Supabase. O Prisma foi escolhido na versão 5 por ter compatibilidade total com CommonJS (`require`), que é o sistema de módulos usado no projeto.

**Por que Prisma v5:** a versão 7 do Prisma (mais recente) gera apenas TypeScript e não é compatível com projetos CommonJS sem configuração adicional de build. A versão 5 gera o client em JavaScript diretamente, funcionando com `require()` sem necessidade de transpilação.
