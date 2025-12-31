import { useState, useEffect } from 'react';
import { taskAPI } from './services/api';
import type { Task, CreateTaskData, UpdateTaskData } from './Types/Task';

// Components
import { Header } from './components/Header/Header';
import { TaskForm } from './components/Tasks/TaskForm';
import { TaskFilters } from './components/TaskFilters/TaskFilters';
import { TaskStats } from './components/TaskStats/TaskStats';
import { TaskList } from './components/TaskList/TaskList';
import { ErrorAlert } from './components/ErrorAlert/ErrorAlert';
import { LoadingSpinner } from './components/LoadingSpinner/LoadingSpinner';
import { ProgressBar } from './components/ProgressBar/ProgressBar';
import { Footer } from './components/Footer/Footer';

import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Carregar tasks ao inicializar
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await taskAPI.getTasks();
      const tasksData = Array.isArray(response) ? response : [];
      setTasks(tasksData);
    } catch (err) {
      setError('Erro ao carregar tasks. Verifique se o backend está rodando.');
      console.error('Erro ao carregar tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data: CreateTaskData) => {
    try {
      const newTask = await taskAPI.createTask(data);
      setTasks((prev) => [newTask, ...prev]);
      setError(null);
    } catch (err) {
      setError('Erro ao criar task');
      console.error('Erro ao criar task:', err);
    }
  };

  const handleUpdateTask = async (id: string, data: UpdateTaskData) => {
    try {
      const updatedTask = await taskAPI.updateTask(id, data);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
      setError(null);
    } catch (err) {
      setError('Erro ao atualizar task');
      console.error('Erro ao atualizar task:', err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await taskAPI.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
      setError(null);
    } catch (err) {
      setError('Erro ao deletar task');
      console.error('Erro ao deletar task:', err);
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      const updatedTask = await taskAPI.toggleTask(id);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
      setError(null);
    } catch (err) {
      setError('Erro ao alterar status da task');
      console.error('Erro ao toggle task:', err);
    }
  };

  // Filtrar tasks
  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case 'pending':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  // Calcular estatísticas
  const stats = {
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col">
      <Header />

      <div className="container mx-auto px-4 py-8 flex-1">
        {/* Alerta de erro */}
        {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

        {/* Formulário para criar nova task */}
        <div className="mb-8">
          <TaskForm onSubmit={handleCreateTask} />
        </div>

        {/* Barra de progresso */}
        <div className="mb-8">
          <ProgressBar total={stats.total} completed={stats.completed} />
        </div>

        {/* Estatísticas */}
        <TaskStats
          total={stats.total}
          completed={stats.completed}
          pending={stats.pending}
        />

        {/* Filtros */}
        <TaskFilters filter={filter} onFilterChange={setFilter} />

        {/* Lista de tasks */}
        <TaskList
          tasks={filteredTasks}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
