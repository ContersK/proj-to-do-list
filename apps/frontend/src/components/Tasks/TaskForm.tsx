import React, { useState } from 'react';
import { Plus, X, Zap } from 'lucide-react';
import type { CreateTaskData } from '../../Types/Task';

export interface TaskFormProps {
  onSubmit: (data: CreateTaskData) => void;
  isLoading?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full p-4 border-2 border-dashed border-blue-300 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group hover:shadow-lg"
      >
        <Plus
          size={20}
          className="group-hover:rotate-90 transition-transform"
        />
        Adicionar nova tarefa
      </button>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl shadow-xl border border-blue-100/50 p-6 md:p-8 mb-8 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-3 rounded-xl shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-gray-900">
              Nova Tarefa
            </h3>
            <p className="text-xs text-gray-500">Organize seu dia</p>
          </div>
        </div>
        <button
          onClick={handleCancel}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200/50 rounded-lg transition-all"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
            Título *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Comprar supermercado"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 font-medium hover:border-gray-300 bg-white/50"
            required
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
            Descrição (opcional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Adicione detalhes sobre sua tarefa..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all text-gray-900 font-medium hover:border-gray-300 bg-white/50"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
            Prioridade
          </label>
          <div className="flex gap-3 flex-wrap">
            {(['low', 'medium', 'high'] as const).map((p) => (
              <label
                key={p}
                className={`flex-1 min-w-[100px] relative cursor-pointer rounded-xl border-2 p-4 transition-all font-semibold ${
                  priority === p
                    ? priority === 'low'
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900'
                      : priority === 'medium'
                      ? 'border-amber-500 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-900'
                      : 'border-red-500 bg-gradient-to-br from-red-50 to-red-100 text-red-900'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <input
                  type="radio"
                  name="priority"
                  value={p}
                  checked={priority === p}
                  onChange={(e) =>
                    setPriority(e.target.value as 'low' | 'medium' | 'high')
                  }
                  className="sr-only"
                />
                <div className="flex items-center justify-between">
                  <span
                    className={`font-semibold text-sm ${
                      p === 'low'
                        ? 'text-blue-600'
                        : p === 'medium'
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}
                  >
                    {p === 'low'
                      ? '◯ Baixa'
                      : p === 'medium'
                      ? '◐ Média'
                      : '◉ Alta'}
                  </span>
                  {priority === p && (
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!title.trim() || isLoading}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Criando...
              </>
            ) : (
              <>
                <Plus size={18} />
                Criar Tarefa
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
