import React from 'react';
import { Github, Heart, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900 text-gray-300 mt-16 border-t border-gray-800/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* About */}
          <div className="group">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2 text-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              TaskFlow
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed font-medium">
              Uma aplicação moderna e intuitiva para gerenciar suas tarefas do
              dia a dia de forma eficiente e produtiva.
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg uppercase tracking-wide">
              Recursos
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <span className="text-blue-500 font-bold">✓</span> Criar e
                gerenciar tarefas
              </li>
              <li className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <span className="text-blue-500 font-bold">✓</span> Definir
                prioridades
              </li>
              <li className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <span className="text-blue-500 font-bold">✓</span> Filtrar por
                status
              </li>
              <li className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <span className="text-blue-500 font-bold">✓</span> Acompanhar
                progresso
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg uppercase tracking-wide">
              Tecnologias
            </h4>
            <ul className="space-y-2 text-sm text-gray-400 font-medium">
              <li className="hover:text-blue-400 transition-colors">
                ⚛ React + TypeScript
              </li>
              <li className="hover:text-blue-400 transition-colors">
                🎨 Tailwind CSS
              </li>
              <li className="hover:text-blue-400 transition-colors">
                🚀 Node.js + Express
              </li>
              <li className="hover:text-blue-400 transition-colors">
                💾 Prisma + SQLite
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400 font-medium">
              © {currentYear} TaskFlow. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 font-semibold group"
              >
                <Github
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
                GitHub
              </a>
              <span className="text-gray-600">•</span>
              <p className="text-sm text-gray-400 flex items-center gap-1 font-medium">
                Feito com{' '}
                <Heart size={16} className="text-red-500 animate-pulse" /> por
                Dev
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
