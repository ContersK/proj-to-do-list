import React from 'react';
import { ListTodo, Zap, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-8 md:py-12 shadow-2xl">
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full opacity-20 blur-3xl"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="bg-white/20 backdrop-blur-xl p-3 md:p-4 rounded-xl border border-white/30 shadow-xl hover:bg-white/30 hover:border-white/50 transition-all duration-300 transform hover:scale-110">
              <ListTodo className="w-6 md:w-8 h-6 md:h-8" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
                  TaskFlow
                </h1>
                <div className="flex items-center gap-1 bg-yellow-400/30 px-2 md:px-3 py-1 rounded-full">
                  <Zap className="w-4 md:w-5 h-4 md:h-5 text-yellow-300" />
                  <Sparkles className="w-4 md:w-5 h-4 md:h-5 text-yellow-200" />
                </div>
              </div>
              <p className="text-blue-100/90 mt-1 md:mt-2 text-sm md:text-base font-medium">
                Organize suas tarefas com eficiência
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
