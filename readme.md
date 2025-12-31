# 📝 To-Do List Application

Aplicação completa de gerenciamento de tarefas (To-Do List) desenvolvida com stack moderna: React 19, TypeScript, Node.js, Express, Prisma ORM e Tailwind CSS. Interface responsiva e API RESTful robusta.

## ✨ Funcionalidades

### Frontend

- ✅ Interface moderna com Tailwind CSS
- ✅ Criar, editar e remover tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Filtros (Todas, Pendentes, Concluídas)
- ✅ Sistema de prioridades (Baixa, Média, Alta)
- ✅ Estatísticas e barra de progresso
- ✅ Modo de edição inline
- ✅ Confirmação antes de excluir
- ✅ Design responsivo para mobile e desktop
- ✅ Animações e transições suaves

### Backend

- ✅ API RESTful com Express
- ✅ Banco de dados SQLite com Prisma ORM
- ✅ CRUD completo de tarefas
- ✅ Sistema de usuários
- ✅ Paginação de resultados
- ✅ Tratamento de erros robusto
- ✅ Validação de dados

## 🚀 Tecnologias Utilizadas

### Frontend

- **React 19.1.1** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite 7.3.0** - Build tool
- **Tailwind CSS 3** - Estilização
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones modernos
- **PostCSS & Autoprefixer** - Processamento CSS

### Backend

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma ORM** - Database toolkit
- **SQLite** - Banco de dados
- **ts-node-dev** - Hot reload em desenvolvimento
- **ESLint** - Padronização de código

## 📂 Estrutura do Projeto

```
proj-to-do-list/
├── apps/
│   ├── backend/                    # API Node.js + Express
│   │   ├── src/
│   │   │   ├── index.ts            # Entry point
│   │   │   ├── lib/                # Configurações (Prisma)
│   │   │   └── server/
│   │   │       ├── Server.ts       # Configuração Express
│   │   │       ├── controllers/    # Lógica de negócio
│   │   │       │   ├── tasks/      # CRUD de tarefas
│   │   │       │   └── users/      # Gerenciamento de usuários
│   │   │       ├── database/       # Acesso ao banco
│   │   │       ├── routes/         # Definição de rotas
│   │   │       └── shared/         # Middlewares e utilitários
│   │   ├── prisma/
│   │   │   └── schema.prisma       # Schema do banco de dados
│   │   ├── tests/                  # Testes automatizados
│   │   ├── nodemon.json
│   │   ├── tsconfig.json
│   │   ├── package.json
│   │   └── DOCUMENTATION.md        # 📚 Documentação detalhada
│   │
│   └── frontend/                   # React + TypeScript + Tailwind
│       ├── src/
│       │   ├── main.tsx            # Entry point
│       │   ├── App.tsx             # Componente raiz
│       │   ├── components/         # Componentes React
│       │   │   ├── Header/
│       │   │   ├── Footer/
│       │   │   ├── Tasks/          # TaskForm, TaskItems
│       │   │   ├── TaskList/
│       │   │   ├── TaskStats/
│       │   │   ├── TaskFilters/
│       │   │   ├── ProgressBar/
│       │   │   ├── ErrorAlert/
│       │   │   └── LoadingSpinner/
│       │   ├── pages/              # Páginas
│       │   │   └── Home/
│       │   ├── services/           # API Client (Axios)
│       │   │   └── api.ts
│       │   ├── Types/              # TypeScript types
│       │   │   └── Task.ts
│       │   └── assets/             # Imagens e recursos
│       ├── public/
│       ├── index.html
│       ├── vite.config.ts
│       ├── tailwind.config.ts
│       ├── postcss.config.js
│       ├── tsconfig.json
│       ├── package.json
│       └── DOCUMENTATION.md        # 📚 Documentação detalhada
│
├── readme.md                       # Este arquivo
└── package.json
```

## 🚀 Instalação

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passo a passo

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/seu-usuario/proj-to-do-list.git
   cd proj-to-do-list
   ```

2. **Instale as dependências do Backend:**

   ```bash
   cd apps/backend
   npm install
   ```

3. **Configure o banco de dados (Backend):**

   ```bash
   # Gera o Prisma Client e cria o banco
   npx prisma generate
   npx prisma migrate dev --name init

   # (Opcional) Abra o Prisma Studio para visualizar dados
   npx prisma studio
   ```

4. **Instale as dependências do Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

## 🎯 Como Usar

### Iniciar o Backend (API)

```bash
cd apps/backend
npm start
```

O servidor estará rodando em: **http://localhost:3001**

### Iniciar o Frontend

```bash
cd apps/frontend
npm start
```

A aplicação estará disponível em: **http://localhost:5173**

### Acessar a aplicação

1. Abra o navegador em `http://localhost:5173`
2. Clique no botão **+** para criar uma nova tarefa
3. Preencha título, descrição e prioridade
4. Use os filtros para visualizar tarefas específicas
5. Clique no checkbox para marcar como concluída
6. Use os botões de editar/excluir para gerenciar tarefas

## 📡 Endpoints da API

### Tasks

- `GET /tasks` - Lista todas as tarefas (com paginação)
- `GET /tasks/:id` - Busca tarefa específica
- `POST /tasks` - Cria nova tarefa
- `PUT /tasks/:id` - Atualiza tarefa completa
- `PATCH /tasks/:id/toggle` - Alterna status de conclusão
- `DELETE /tasks/:id` - Remove tarefa

### Users

- `GET /users` - Lista usuários
- `POST /users` - Cria novo usuário
- `POST /users/login` - Autenticação

**Formato de resposta:**

```json
{
  "data": {
    /* dados */
  },
  "meta": {
    "total": 10,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

## 🗄️ Schema do Banco de Dados

### Task

```prisma
model Task {
  id          String    @id @default(cuid())
  title       String
  description String?
  completed   Boolean   @default(false)
  priority    Priority  @default(MEDIUM)
  userId      String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

enum Priority {
  LOW
  MEDIUM
  HIGH
}
```

## 🧪 Testes

### Backend

```bash
cd apps/backend
npm test
```

Os testes cobrem:

- CRUD de tarefas
- Validações
- Autenticação de usuários

## 📚 Documentação Completa

Para informações detalhadas sobre cada arquivo e componente:

- **Backend:** Veja [apps/backend/DOCUMENTATION.md](apps/backend/DOCUMENTATION.md)

  - Arquitetura do servidor
  - Descrição de cada controller
  - Explicação das rotas
  - Configuração do Prisma
  - Fluxo de requisições

- **Frontend:** Veja [apps/frontend/DOCUMENTATION.md](apps/frontend/DOCUMENTATION.md)
  - Arquitetura de componentes
  - Descrição de cada componente
  - Gerenciamento de estado
  - Integração com API
  - Guia de estilos Tailwind

## 🛠️ Scripts Disponíveis

### Backend

```bash
npm start          # Inicia servidor de desenvolvimento
npm run build      # Compila TypeScript
npm test           # Executa testes
npx prisma studio  # Abre interface visual do banco
npx prisma migrate dev --name <nome>  # Cria nova migração
```

### Frontend

```bash
npm start          # Inicia Vite dev server
npm run dev        # Alias para start
npm run build      # Build de produção
npm run preview    # Preview da build
npm run lint       # Executa ESLint
```

## 🎨 Design System

### Cores

- **Primárias:** Blue (tema), Purple (gradientes)
- **Status:** Green (sucesso), Red (erro), Yellow (aviso)
- **Prioridades:**
  - 🟢 Low: Verde
  - 🟡 Medium: Amarelo
  - 🔴 High: Vermelho

### Componentes UI

- Cards com gradientes e sombras
- Animações suaves em hover
- Modais para criação/edição
- Confirmação de exclusão
- Feedback visual de ações

## 🔒 Segurança

- CORS configurado
- Validação de dados no backend
- Prisma previne SQL injection
- Tratamento de erros robusto
- (Futuro) Autenticação JWT

## 🚀 Deploy

### Backend

Sugestões:

- **Heroku** - Deploy fácil com Procfile
- **Railway** - Suporte nativo a Prisma
- **Render** - Free tier generoso
- **Fly.io** - Deploy global

### Frontend

Sugestões:

- **Vercel** - Otimizado para Vite/React
- **Netlify** - CI/CD automático
- **GitHub Pages** - Hospedagem gratuita

### Variáveis de Ambiente

**Backend (.env):**

```env
DATABASE_URL="file:./dev.db"
PORT=3001
JWT_SECRET="seu-secret-aqui"
```

**Frontend (.env):**

```env
VITE_API_URL=http://localhost:3001
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

Desenvolvido durante aprendizado de desenvolvimento Full Stack com React e Node.js.

## 📞 Suporte

Para dúvidas ou problemas:

1. Consulte a documentação detalhada em `apps/backend/DOCUMENTATION.md` e `apps/frontend/DOCUMENTATION.md`
2. Verifique os issues no GitHub
3. Abra um novo issue se necessário

## 🔄 Roadmap

- [ ] Autenticação JWT completa
- [ ] Sistema de tags para tarefas
- [ ] Filtros avançados (data, tags)
- [ ] Modo escuro (Dark mode)
- [ ] PWA (Progressive Web App)
- [ ] Notificações push
- [ ] Compartilhamento de listas
- [ ] Integração com calendário
- [ ] Export/Import de tarefas (JSON, CSV)
- [ ] Testes E2E com Cypress

## 📊 Status do Projeto

✅ **Funcional e pronto para uso!**

- [x] Backend API completa
- [x] Frontend responsivo
- [x] CRUD de tarefas
- [x] Filtros e estatísticas
- [x] Sistema de prioridades
- [x] Persistência de dados
- [x] Documentação completa

---

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!

### Backend

1. Inicie o servidor backend:
   ```bash
   npm start
   ```
2. O backend estará disponível em `http://localhost:3000`

### Frontend

1. Inicie o servidor frontend:
   ```bash
   npm run dev
   ```
2. Acesse a interface web em `http://localhost:5173` (ou porta informada pelo Vite)

## Contribuição

Contribuições são bem-vindas! Abra issues ou envie pull requests.

## Licença

Este projeto está sob a licença MIT.
