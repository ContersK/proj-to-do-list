import React from 'react';
import { ListTodo, CheckCircle, Clock } from 'lucide-react';

interface TaskStatsProps {
  total: number;
  completed: number;
  pending: number;
}

export const TaskStats: React.FC<TaskStatsProps> = ({
  total,
  completed,
  pending,
}) => {
  const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
      {/* Card Total */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border border-blue-200/50 hover:border-blue-300 transform hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">
              Total de Tarefas
            </p>
            <p className="text-5xl md:text-6xl font-black text-blue-900 mt-3">
              {total}
            </p>
            <p className="text-sm text-blue-600/70 mt-3 font-medium">
              Tarefas no total
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-4 md:p-5 rounded-2xl shadow-lg group-hover:shadow-xl transition-all">
            <ListTodo className="w-8 md:w-10 h-8 md:h-10 text-white" />
          </div>
        </div>
      </div>

      {/* Card Concluídas */}
      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border border-emerald-200/50 hover:border-emerald-300 transform hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest">
              Concluídas
            </p>
            <p className="text-5xl md:text-6xl font-black text-emerald-900 mt-3">
              {completed}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex-1 h-2 bg-emerald-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
              <span className="text-xs font-bold text-emerald-600">
                {completionRate}%
              </span>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-4 md:p-5 rounded-2xl shadow-lg">
            <CheckCircle className="w-8 md:w-10 h-8 md:h-10 text-white" />
          </div>
        </div>
      </div>

      {/* Card Pendentes */}
      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border border-amber-200/50 hover:border-amber-300 transform hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-amber-600 text-xs font-bold uppercase tracking-widest">
              Pendentes
            </p>
            <p className="text-5xl md:text-6xl font-black text-amber-900 mt-3">
              {pending}
            </p>
            <p className="text-sm text-amber-600/70 mt-3 font-medium">
              Aguardando conclusão
            </p>
          </div>
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-4 md:p-5 rounded-2xl shadow-lg">
            <Clock className="w-8 md:w-10 h-8 md:h-10 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};
