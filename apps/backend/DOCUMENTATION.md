# Documentação do Backend - To-Do List API

## 📋 Visão Geral

Backend da aplicação To-Do List desenvolvido com Node.js, Express, TypeScript e Prisma ORM. Fornece uma API RESTful para gerenciamento de tarefas e usuários.

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas (MVC), separando responsabilidades entre Controllers, Database e Routes.

---

## 📂 Estrutura de Diretórios

```
backend/
├── src/
│   ├── index.ts                 # Ponto de entrada da aplicação
│   ├── lib/                     # Configurações e utilitários
│   │   ├── prisma.config.ts     # Configuração do Prisma Client
│   │   └── prisma.ts            # Instância do Prisma Client
│   └── server/
│       ├── Server.ts            # Configuração do servidor Express
│       ├── controllers/         # Controladores da aplicação
│       │   ├── index.ts         # Exportação centralizada
│       │   ├── tasks/           # Controladores de tarefas
│       │   └── users/           # Controladores de usuários
│       ├── database/            # Camada de acesso ao banco
│       │   └── models/          # Modelos de dados
│       ├── routes/              # Definição de rotas
│       │   └── index.ts         # Rotas da API
│       └── shared/              # Recursos compartilhados
│           ├── middlewares/     # Middlewares customizados
│           └── services/        # Serviços auxiliares
├── prisma/
│   └── schema.prisma            # Schema do banco de dados
├── tests/                       # Testes automatizados
├── nodemon.json                 # Configuração do Nodemon
├── tsconfig.json                # Configuração do TypeScript
└── package.json                 # Dependências e scripts
```

---

## 📄 Descrição dos Arquivos Principais

### **src/index.ts**

**Função:** Ponto de entrada da aplicação.

- Importa e inicializa o servidor Express
- Define a porta de execução (3001)
- Inicia o servidor

```typescript
// Importa o servidor configurado e inicia na porta 3001
```

---

### **src/lib/prisma.config.ts**

**Função:** Configuração do Prisma Client com LibSQL.

- Configura o adaptador LibSQL para SQLite
- Define a conexão com o banco de dados
- Exporta a instância configurada do Prisma

**Responsabilidades:**

- Criar o adaptador de banco de dados
- Configurar a URL de conexão
- Preparar o Prisma Client para uso

---

### **src/lib/prisma.ts**

**Função:** Instância única do Prisma Client (Singleton).

- Exporta a instância do Prisma para ser usada em toda a aplicação
- Garante uma única conexão com o banco de dados
- Evita múltiplas instâncias do cliente

**Uso:**

```typescript
import { prisma } from './lib/prisma';
const tasks = await prisma.task.findMany();
```

---

### **src/server/Server.ts**

**Função:** Configuração principal do servidor Express.

**Responsabilidades:**

- Configurar middlewares (JSON, CORS)
- Registrar rotas da API
- Configurar tratamento de erros
- Exportar instância do servidor

**Middlewares:**

- `express.json()` - Parse de requisições JSON
- `cors()` - Habilita CORS para comunicação com frontend

**Estrutura:**

```typescript
class Server {
  private express: express.Application;

  constructor() {
    this.express = express();
    this.middlewares();
    this.routes();
  }
}
```

---

### **src/server/routes/index.ts**

**Função:** Definição de todas as rotas da API.

**Rotas de Tasks:**

- `GET /tasks` - Lista todas as tarefas (com paginação)
- `GET /tasks/:id` - Busca tarefa por ID
- `POST /tasks` - Cria nova tarefa
- `PUT /tasks/:id` - Atualiza tarefa completa
- `PATCH /tasks/:id/toggle` - Alterna status de conclusão
- `DELETE /tasks/:id` - Remove tarefa

**Rotas de Users:**

- `GET /users` - Lista usuários
- `POST /users` - Cria novo usuário
- `POST /users/login` - Autenticação de usuário

**Padrão de resposta:**

```typescript
{
  data: T,           // Dados da resposta
  meta?: {           // Metadados (paginação, etc)
    total: number,
    page: number,
    limit: number,
    totalPages: number
  }
}
```

---

## 🎮 Controllers

### **src/server/controllers/tasks/**

Controladores responsáveis por operações CRUD de tarefas.

#### **Create.ts**

- Cria nova tarefa no banco de dados
- Valida dados de entrada
- Retorna tarefa criada

#### **GetAll.ts**

- Lista todas as tarefas com paginação
- Filtros opcionais (completo, prioridade)
- Retorna array de tarefas + metadados

#### **GetById.ts**

- Busca tarefa específica por ID
- Retorna 404 se não encontrada

#### **UpdateById.ts**

- Atualiza tarefa existente
- Validação de campos
- Retorna tarefa atualizada

#### **DeleteById.ts**

- Remove tarefa do banco
- Retorna status 204 (No Content)

#### **Toggle.ts**

- Alterna status completed da tarefa
- Útil para marcar/desmarcar conclusão

---

### **src/server/controllers/users/**

Controladores para gerenciamento de usuários.

#### **Create.ts**

- Cria novo usuário
- Hash de senha (se implementado)
- Validação de email único

#### **SignIn.ts**

- Autenticação de usuário
- Verifica credenciais
- Gera token JWT (se implementado)

---

## 🗄️ Database Layer

### **src/server/database/models/**

Modelos que abstraem acesso ao banco de dados via Prisma.

**Padrão Repository:**

- Encapsula lógica de acesso ao banco
- Facilita testes unitários
- Desacopla controllers do ORM

---

## 🛡️ Shared Resources

### **src/server/shared/middlewares/**

Middlewares customizados para:

- Autenticação e autorização
- Validação de requisições
- Tratamento de erros
- Logging

### **src/server/shared/services/**

Serviços auxiliares:

- Validação de dados
- Formatação de respostas
- Utilitários comuns

---

## 🗃️ Prisma Schema

### **prisma/schema.prisma**

Define a estrutura do banco de dados.

**Modelos:**

#### **User**

```prisma
model User {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  password  String?
  createdAt DateTime @default(now())
  tasks     Task[]
}
```

#### **Task**

```prisma
model Task {
  id          String    @id @default(cuid())
  title       String
  description String?
  completed   Boolean   @default(false)
  priority    Priority  @default(MEDIUM)
  userId      String?
  user        User?     @relation(fields: [userId], references: [id])
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

enum Priority {
  LOW
  MEDIUM
  HIGH
}
```

---

## 🚀 Scripts Disponíveis

```json
{
  "start": "ts-node-dev --respawn --transpile-only src/index.ts",
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "build": "tsc",
  "prisma:migrate": "prisma migrate dev",
  "prisma:studio": "prisma studio",
  "test": "jest"
}
```

**Comandos:**

- `npm start` - Inicia servidor em modo desenvolvimento
- `npm run build` - Compila TypeScript para JavaScript
- `npm run prisma:migrate` - Aplica migrações do banco
- `npm run prisma:studio` - Abre interface visual do Prisma

---

## 🔧 Configurações

### **tsconfig.json**

Configurações do TypeScript:

- Target: ES2020
- Module: CommonJS
- Strict mode habilitado
- Source maps para debug

### **nodemon.json**

Configuração do ts-node-dev:

- Watch em arquivos .ts
- Ignora node_modules
- Restart automático

---

## 📊 Fluxo de Requisição

```
Cliente (Frontend)
    ↓
[HTTP Request]
    ↓
Server.ts (Express)
    ↓
Routes (index.ts)
    ↓
Controllers (tasks/users)
    ↓
Database Models (Prisma)
    ↓
Banco de Dados (SQLite)
    ↓
[HTTP Response]
    ↓
Cliente (Frontend)
```

---

## 🔒 Segurança

- CORS configurado para permitir requests do frontend
- Validação de dados nas controllers
- Prisma previne SQL injection
- (Implementar) JWT para autenticação
- (Implementar) Bcrypt para hash de senhas

---

## 📝 Boas Práticas

1. **Separação de Responsabilidades:** Controllers → Models → Database
2. **Validação:** Dados validados antes de salvar no banco
3. **Tratamento de Erros:** Try-catch em todas as operações assíncronas
4. **Tipagem:** TypeScript para type safety
5. **Paginação:** Endpoints de listagem com paginação
6. **Status HTTP:** Códigos apropriados (200, 201, 400, 404, 500)

---

## 🧪 Testes

Os testes estão organizados em:

- `tests/tasks/` - Testes de endpoints de tarefas
- `tests/users/` - Testes de endpoints de usuários

Execute com: `npm test`

---

## 🌐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend:

```env
DATABASE_URL="file:./dev.db"
PORT=3001
JWT_SECRET="seu-secret-aqui"
```

---

## 📞 Suporte

Para dúvidas ou sugestões, consulte a documentação do Prisma e Express:

- [Prisma Docs](https://www.prisma.io/docs)
- [Express Docs](https://expressjs.com)
