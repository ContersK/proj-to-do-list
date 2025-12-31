import React from 'react';
import { ClipboardList } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-blue-50 p-6 rounded-full mb-4">
        <ClipboardList className="w-12 h-12 text-blue-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Nenhuma tarefa aqui
      </h3>
      <p className="text-gray-500 text-center max-w-sm mb-6">
        Comece adicionando uma nova tarefa usando o botão acima para organizar
        suas atividades.
      </p>
      <div className="flex gap-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-blue-400 rounded-full" />
          <span>Crie tarefas</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-green-400 rounded-full" />
          <span>Marque como concluídas</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-red-400 rounded-full" />
          <span>Gerencie prioridades</span>
        </div>
      </div>
    </div>
  );
};
