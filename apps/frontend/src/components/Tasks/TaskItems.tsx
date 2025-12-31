import React, { useState } from 'react';
import { Check, Edit2, Trash2, Save, X, Calendar } from 'lucide-react';
import type { Task, UpdateTaskData } from '../../Types/Task';
import { DeleteConfirmDialog } from '../DeleteConfirmDialog/DeleteConfirmDialog';

interface TaskItemProps {
  task: Task;
  onUpdate: (id: string, data: UpdateTaskData) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const priorityConfig = {
  low: {
    color: 'bg-blue-100 text-blue-700 border-blue-300',
    label: 'Baixa',
    icon: '◯',
  },
  medium: {
    color: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    label: 'Média',
    icon: '◐',
  },
  high: {
    color: 'bg-red-100 text-red-700 border-red-300',
    label: 'Alta',
    icon: '◉',
  },
};

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onUpdate,
  onDelete,
  onToggle,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(
    task.description || '',
  );
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setIsEditing(false);
  };

  const handleDeleteConfirm = () => {
    setShowDeleteDialog(false);
    onDelete(task.id);
  };

  const taskPriority = (task as any).priority || 'medium';
  const priority =
    priorityConfig[taskPriority as keyof typeof priorityConfig] ||
    priorityConfig.medium;

  return (
    <>
      <div
        className={`bg-gradient-to-br from-white to-gray-50/30 rounded-2xl shadow-md hover:shadow-xl border border-gray-200/60 hover:border-blue-300 p-4 md:p-5 transition-all duration-300 group ${
          task.completed
            ? 'opacity-75 bg-gradient-to-br from-gray-50 to-gray-100'
            : ''
        }`}
      >
        <div className="flex items-start gap-3">
          {/* Checkbox para toggle */}
          <button
            onClick={() => onToggle(task.id)}
            className={`flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-all flex-shrink-0 mt-1 ${
              task.completed
                ? 'bg-gradient-to-br from-green-400 to-green-500 border-green-500 text-white shadow-md'
                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }`}
          >
            {task.completed && <Check size={14} strokeWidth={3} />}
          </button>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                  placeholder="Título da tarefa"
                  autoFocus
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                  rows={2}
                  placeholder="Descrição (opcional)"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-1 text-xs font-semibold transition-colors"
                  >
                    <Save size={14} />
                    Salvar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-3 py-1 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 flex items-center gap-1 text-xs font-semibold transition-colors"
                  >
                    <X size={14} />
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3
                      className={`font-semibold text-sm ${
                        task.completed
                          ? 'line-through text-gray-400'
                          : 'text-gray-900'
                      }`}
                    >
                      {task.title}
                    </h3>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-semibold border inline-block flex-shrink-0 ${priority.color}`}
                  >
                    {priority.icon} {priority.label}
                  </span>
                </div>

                {task.description && (
                  <p
                    className={`text-sm break-words ${
                      task.completed
                        ? 'line-through text-gray-300'
                        : 'text-gray-600'
                    }`}
                  >
                    {task.description}
                  </p>
                )}

                <div className="flex items-center gap-3 text-xs text-gray-400 mt-3 pt-2 border-t border-gray-100">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(task.createdAt).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  {task.completed && (
                    <span className="text-green-600 font-semibold">
                      ✓ Concluída
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Botões de ação */}
          {!isEditing && (
            <div className="flex gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                title="Editar tarefa"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => setShowDeleteDialog(true)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Deletar tarefa"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <DeleteConfirmDialog
        isOpen={showDeleteDialog}
        title="Deletar tarefa?"
        description={`Tem certeza que deseja deletar a tarefa "${task.title}"? Esta ação não pode ser desfeita.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </>
  );
};
