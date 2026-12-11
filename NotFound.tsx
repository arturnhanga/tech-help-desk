import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { UndrawIllustration } from './UndrawIllustration';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-[700px] mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
      <UndrawIllustration variant="not-found" className="w-64 h-44 mx-auto" />
      <h1 className="font-display text-3xl font-bold text-[#18221D]">
        Página não encontrada
      </h1>
      <p className="text-base text-[#526059] leading-relaxed">
        O endereço que tentou abrir não existe no TechHelp. Volte à página
        inicial ou explore as categorias para encontrar a solução desejada.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#124B35] text-white text-sm font-semibold hover:bg-[#0D3A29] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>
        <Link
          to="/categorias"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#D4DDD8] text-sm font-semibold text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
        >
          Ver categorias
        </Link>
      </div>
    </div>
  );
};
