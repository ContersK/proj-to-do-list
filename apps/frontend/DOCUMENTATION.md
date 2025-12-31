# Documentação do Frontend - To-Do List Application

## 📋 Visão Geral

Frontend da aplicação To-Do List desenvolvido com React 19, TypeScript, Vite e Tailwind CSS. Interface moderna e responsiva para gerenciamento de tarefas.

## 🏗️ Arquitetura

Aplicação React baseada em componentes funcionais com hooks para gerenciamento de estado e efeitos colaterais.

---

## 📂 Estrutura de Diretórios

```
frontend/
├── src/
│   ├── main.tsx                 # Ponto de entrada da aplicação
│   ├── App.tsx                  # Componente raiz da aplicação
│   ├── App.css                  # Estilos globais da aplicação
│   ├── index.css                # Estilos base + Tailwind
│   ├── routes.tsx               # Definição de rotas (se usar)
│   ├── vite-env.d.ts            # Tipagens do Vite
│   │
│   ├── components/              # Componentes reutilizáveis
│   │   ├── Header/              # Cabeçalho da aplicação
│   │   │   └── Header.tsx
│   │   ├── Footer/              # Rodapé da aplicação
│   │   │   └── Footer.tsx
│   │   ├── Tasks/               # Componentes de tarefas
│   │   │   ├── TaskForm.tsx     # Formulário de criação
│   │   │   └── TaskItems.tsx    # Item individual de tarefa
│   │   ├── TaskList/            # Lista de tarefas
│   │   │   └── TaskList.tsx
│   │   ├── TaskStats/           # Estatísticas das tarefas
│   │   │   └── TaskStats.tsx
│   │   ├── TaskFilters/         # Filtros de tarefas
│   │   │   └── TaskFilters.tsx
│   │   ├── ProgressBar/         # Barra de progresso
│   │   │   └── ProgressBar.tsx
│   │   ├── ErrorAlert/          # Alertas de erro
│   │   │   └── ErrorAlert.tsx
│   │   └── LoadingSpinner/      # Indicador de loading
│   │       └── LoadingSpinner.tsx
│   │
│   ├── pages/                   # Páginas da aplicação
│   │   └── Home/
│   │       └── Home.tsx
│   │
│   ├── services/                # Serviços de API
│   │   └── api.ts               # Cliente Axios + endpoints
│   │
│   ├── Types/                   # Definições de tipos TypeScript
│   │   └── Task.ts              # Tipos relacionados a tarefas
│   │
│   └── assets/                  # Recursos estáticos
│       └── (imagens, ícones, etc)
│
├── public/                      # Arquivos públicos estáticos
│   └── img/
│
├── index.html                   # HTML base
├── vite.config.ts               # Configuração do Vite
├── tsconfig.json                # Configuração do TypeScript
├── tsconfig.app.json            # Config TS para aplicação
├── tsconfig.node.json           # Config TS para scripts Node
├── tailwind.config.ts           # Configuração do Tailwind CSS
├── postcss.config.js            # Configuração do PostCSS
├── eslint.config.js             # Configuração do ESLint
└── package.json                 # Dependências e scripts
```

---

## 📄 Descrição dos Arquivos Principais

### **src/main.tsx**

**Função:** Ponto de entrada da aplicação React.

**Responsabilidades:**

- Renderiza o componente raiz `<App />` no DOM
- Configura o React StrictMode
- Importa estilos globais

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

---

### **src/App.tsx**

**Função:** Componente principal que orquestra toda a aplicação.

**Responsabilidades:**

- Gerencia estado global das tarefas
- Coordena comunicação com backend via API
- Controla loading e tratamento de erros
- Implementa lógica de filtros e estatísticas
- Distribui dados para componentes filhos

**Estados principais:**

```typescript
const [tasks, setTasks] = useState<Task[]>([]); // Lista de tarefas
const [loading, setLoading] = useState(true); // Estado de carregamento
const [error, setError] = useState<string | null>(null); // Erros
const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
```

**Funções principais:**

- `loadTasks()` - Carrega tarefas do backend
- `handleCreateTask()` - Cria nova tarefa
- `handleUpdateTask()` - Atualiza tarefa existente
- `handleDeleteTask()` - Remove tarefa
- `handleToggleTask()` - Alterna status de conclusão

**Estrutura de componentes:**

```
<App>
  <Header />
  <ErrorAlert />
  <TaskStats />
  <ProgressBar />
  <TaskForm onCreate={handleCreateTask} />
  <TaskFilters filter={filter} onFilterChange={setFilter} />
  <TaskList tasks={filteredTasks} onToggle={...} onUpdate={...} onDelete={...} />
  <Footer />
</App>
```

---

### **src/services/api.ts**

**Função:** Cliente HTTP para comunicação com backend.

**Responsabilidades:**

- Configura instância do Axios
- Define baseURL do backend
- Implementa todos os endpoints da API
- Trata respostas com estrutura `{ data, meta }`

**Configuração:**

```typescript
const api = axios.create({
  baseURL: 'http://localhost:3001/',
  headers: { 'Content-Type': 'application/json' },
});
```

**Endpoints disponíveis:**

```typescript
export const taskAPI = {
  getTasks(): Promise<Task[]>              // GET /tasks
  getTask(id): Promise<Task>               // GET /tasks/:id
  createTask(data): Promise<Task>          // POST /tasks
  updateTask(id, data): Promise<Task>      // PUT /tasks/:id
  deleteTask(id): Promise<void>            // DELETE /tasks/:id
  toggleTask(id): Promise<Task>            // PATCH /tasks/:id/toggle
}
```

**Tratamento de resposta:**
O backend retorna `{ data: T, meta: {...} }`, então extraímos `response.data.data`.

---

### **src/Types/Task.ts**

**Função:** Definições de tipos TypeScript para tarefas.

**Tipos definidos:**

```typescript
// Tarefa completa
export interface Task {
  id: string;
  title: string;
  description?: string | null;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  userId?: string | null;
  createdAt: string;
  updatedAt: string;
}

// Dados para criar tarefa
export interface CreateTaskData {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  userId?: string;
}

// Dados para atualizar tarefa
export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
}
```

---

## 🎨 Componentes

### **components/Header/Header.tsx**

**Função:** Cabeçalho da aplicação.

**Características:**

- Gradiente de fundo (blue → purple → blue)
- Logo com ícone CheckCircle
- Efeito de pulsação no ícone
- Responsivo e com sombra

**Props:** Nenhuma

---

### **components/Footer/Footer.tsx**

**Função:** Rodapé com informações e links.

**Características:**

- Gradiente escuro (gray-900 → gray-800)
- Ícones do Lucide React
- Links para GitHub, LinkedIn, etc.
- Copyright dinâmico

**Props:** Nenhuma

---

### **components/Tasks/TaskForm.tsx**

**Função:** Formulário para criar novas tarefas.

**Props:**

```typescript
interface TaskFormProps {
  onCreate: (data: CreateTaskData) => void;
}
```

**Características:**

- Modal com botão flutuante (+)
- Campos: título, descrição, prioridade
- Validação de título obrigatório
- Seleção visual de prioridade com cores
- Botões de ação (criar/cancelar)

**Estados:**

```typescript
const [isOpen, setIsOpen] = useState(false);
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
```

---

### **components/Tasks/TaskItems.tsx**

**Função:** Renderiza um item individual de tarefa.

**Props:**

```typescript
interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onUpdate: (id: string, data: UpdateTaskData) => void;
  onDelete: (id: string) => void;
}
```

**Características:**

- Card com gradiente e sombra
- Checkbox para marcar conclusão
- Badge de prioridade com cores
- Modo de edição inline
- Confirmação de exclusão
- Animações de hover

**Estados:**

```typescript
const [isEditing, setIsEditing] = useState(false);
const [editTitle, setEditTitle] = useState(task.title);
const [editDescription, setEditDescription] = useState(task.description);
const [showDeleteDialog, setShowDeleteDialog] = useState(false);
```

---

### **components/TaskList/TaskList.tsx**

**Função:** Lista todas as tarefas ou mostra estado vazio.

**Props:**

```typescript
interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, data: UpdateTaskData) => void;
  onDelete: (id: string) => void;
}
```

**Características:**

- Renderiza array de TaskItems
- Componente EmptyState quando não há tarefas
- Grid responsivo

---

### **components/TaskStats/TaskStats.tsx**

**Função:** Exibe estatísticas das tarefas.

**Props:**

```typescript
interface TaskStatsProps {
  total: number;
  completed: number;
  pending: number;
}
```

**Características:**

- Cards com gradientes diferentes para cada métrica
- Ícones representativos (Clipboard, CheckCircle, Clock)
- Layout responsivo em grid
- Efeitos hover com transform

---

### **components/TaskFilters/TaskFilters.tsx**

**Função:** Filtros para visualizar tarefas.

**Props:**

```typescript
interface TaskFiltersProps {
  filter: 'all' | 'pending' | 'completed';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
}
```

**Características:**

- Botões de filtro (Todas, Pendentes, Concluídas)
- Estado ativo com estilo diferenciado
- Contadores por categoria

---

### **components/ProgressBar/ProgressBar.tsx**

**Função:** Barra de progresso visual das tarefas concluídas.

**Props:**

```typescript
interface ProgressBarProps {
  total: number;
  completed: number;
}
```

**Características:**

- Barra animada com gradiente
- Porcentagem de conclusão
- Animação suave de preenchimento
- Cores que mudam conforme progresso

---

### **components/ErrorAlert/ErrorAlert.tsx**

**Função:** Exibe alertas de erro.

**Props:**

```typescript
interface ErrorAlertProps {
  message: string | null;
  onClose: () => void;
}
```

**Características:**

- Alert vermelho com ícone
- Botão de fechar
- Animação de entrada/saída

---

### **components/LoadingSpinner/LoadingSpinner.tsx**

**Função:** Indicador de carregamento.

**Props:** Nenhuma

**Características:**

- Spinner animado
- Centralizado na tela
- Cor do tema da aplicação

---

## 🎨 Estilos

### **src/index.css**

**Função:** Estilos base e configuração do Tailwind.

**Conteúdo:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Variáveis CSS customizadas */
  font-family: 'Inter', 'Segoe UI', 'Arial', sans-serif;
}

body {
  margin: 0;
  min-height: 100vh;
}
```

---

### **src/App.css**

**Função:** Estilos específicos do componente App.

**Responsabilidades:**

- Layout principal da aplicação
- Espaçamentos e paddings
- Container responsivo

---

### **tailwind.config.ts**

**Função:** Configuração do Tailwind CSS.

**Configurações:**

```typescript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* cores customizadas */
      },
      fontFamily: {
        /* fontes customizadas */
      },
    },
  },
  plugins: [],
};
```

---

### **postcss.config.js**

**Função:** Configuração do PostCSS para processar Tailwind.

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## ⚙️ Configurações

### **vite.config.ts**

**Função:** Configuração do Vite (build tool).

**Responsabilidades:**

- Plugin React com Fast Refresh
- Configuração do servidor de desenvolvimento
- Otimizações de build
- Configuração do PostCSS

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  css: {
    postcss: './postcss.config.js',
  },
});
```

---

### **tsconfig.json**

**Função:** Configuração principal do TypeScript.

**Configurações importantes:**

- Target: ES2020
- Strict mode habilitado
- JSX: react-jsx
- Module resolution: bundler

---

### **eslint.config.js**

**Função:** Configuração do ESLint para padronização de código.

**Regras:**

- Padrões do TypeScript
- Boas práticas do React
- Hooks rules
- Formatação consistente

---

## 🚀 Scripts Disponíveis

```json
{
  "dev": "vite",
  "start": "vite",
  "build": "tsc && vite build",
  "preview": "vite preview",
  "lint": "eslint ."
}
```

**Comandos:**

- `npm start` ou `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Compila para produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Verifica código com ESLint

---

## 🔄 Fluxo de Dados

```
App.tsx (Estado Global)
    ↓
  [tasks, setTasks]
    ↓
TaskForm → onCreate → handleCreateTask → api.createTask
    ↓
  Backend
    ↓
TaskList → TaskItems → onToggle/onUpdate/onDelete
    ↓
  Backend
    ↓
loadTasks() → atualiza estado
    ↓
Re-render com novas tasks
```

---

## 📊 Gerenciamento de Estado

### **Estado Local (useState)**

- Formulários (inputs, checkboxes)
- Estados de UI (modals, dialogs)
- Modo de edição

### **Estado Global (App.tsx)**

- Lista de tarefas
- Loading state
- Mensagens de erro
- Filtro ativo

### **Efeitos (useEffect)**

- Carregamento inicial de tarefas
- Sincronização com backend

---

## 🎨 Design System

### **Cores Principais:**

- **Azul:** Tema principal (blue-500, blue-600)
- **Roxo:** Gradientes (purple-600)
- **Verde:** Sucesso (green-500)
- **Vermelho:** Erros e exclusão (red-500)
- **Amarelo:** Avisos (yellow-500)

### **Prioridades:**

- **Low:** Verde (green-500)
- **Medium:** Amarelo (yellow-500)
- **High:** Vermelho (red-500)

### **Espaçamentos:**

- Container: `max-w-7xl mx-auto px-4`
- Gap entre elementos: `gap-4`, `gap-6`, `gap-8`
- Padding: `p-4`, `p-6`, `p-8`

### **Bordas:**

- Radius: `rounded-lg`, `rounded-xl`, `rounded-2xl`
- Sombras: `shadow-lg`, `shadow-xl`, `shadow-2xl`

---

## 📱 Responsividade

A aplicação é totalmente responsiva usando classes do Tailwind:

```typescript
// Mobile-first approach
<div className="
  grid
  grid-cols-1        // Mobile: 1 coluna
  md:grid-cols-2     // Tablet: 2 colunas
  lg:grid-cols-3     // Desktop: 3 colunas
  gap-4
">
```

**Breakpoints do Tailwind:**

- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px
- `2xl:` 1536px

---

## ♿ Acessibilidade

- Ícones do Lucide React com labels
- Contraste adequado de cores
- Botões com estados hover/focus visíveis
- Formulários com labels associados
- Modais com overlay escuro

---

## 🔧 Dependências Principais

```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "axios": "^1.7.9",
  "lucide-react": "^0.469.0",
  "tailwindcss": "^3.4.17"
}
```

**DevDependencies:**

- `vite`: Build tool
- `typescript`: Tipagem estática
- `eslint`: Linting
- `@types/*`: Definições de tipos

---

## 🐛 Debug

### **React DevTools:**

Instale a extensão do navegador para inspecionar componentes e estado.

### **Console.log estratégico:**

```typescript
console.log('Tasks carregadas:', tasks);
console.error('Erro ao criar task:', err);
```

### **Network Tab:**

Verifique requisições à API no DevTools do navegador.

---

## 🚀 Deploy

### **Build:**

```bash
npm run build
```

Gera pasta `dist/` com arquivos otimizados.

### **Plataformas sugeridas:**

- **Vercel:** Deploy automático do GitHub
- **Netlify:** CI/CD integrado
- **GitHub Pages:** Hospedagem gratuita

### **Variáveis de ambiente:**

Crie arquivo `.env`:

```
VITE_API_URL=https://sua-api.com
```

Acesse com: `import.meta.env.VITE_API_URL`

---

## 📝 Boas Práticas

1. **Componentização:** Um componente = uma responsabilidade
2. **Tipagem:** Sempre use TypeScript interfaces
3. **Props:** Defina interfaces claras para props
4. **Estados:** Minimize estado global, prefira local quando possível
5. **Efeitos:** Use useEffect para side effects
6. **Nomes:** Descritivos e em camelCase para componentes
7. **Estrutura:** Mantenha arquivos pequenos e focados
8. **CSS:** Prefira Tailwind classes utilitárias

---

## 🧪 Testes (Futuros)

Sugestão de estrutura de testes:

```
src/
  components/
    Tasks/
      TaskForm.test.tsx
      TaskItems.test.tsx
  services/
    api.test.ts
```

Ferramentas recomendadas:

- **Vitest:** Test runner
- **React Testing Library:** Testes de componentes
- **MSW:** Mock de API

---

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Lucide Icons](https://lucide.dev)

---

## 🤝 Contribuindo

1. Mantenha consistência de código
2. Siga convenções de nomenclatura
3. Documente componentes complexos
4. Teste antes de commitar
5. Escreva commits descritivos

---

## 📞 Suporte

Para dúvidas sobre a aplicação, consulte esta documentação ou os comentários no código-fonte.
