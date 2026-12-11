import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryItem } from './types';
import { UndrawIllustration } from './UndrawIllustration';

interface CategoryCardProps {
  category: CategoryItem;
  problemCount: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  problemCount,
}) => {
  return (
    <Link
      to={`/categorias/${category.slug}`}
      className="group flex flex-col bg-white border border-[#E2E7E4] rounded-xl p-5 hover:border-[#124B35]/50 hover:bg-[#F3F5F3]/50 transition-colors duration-150"
    >
      <div className="bg-[#F3F5F3] rounded-lg p-3 mb-4 overflow-hidden">
        <UndrawIllustration
          variant={category.illustrationKey}
          className="w-full h-32 mx-auto transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <h3 className="font-display text-base font-semibold text-[#18221D] group-hover:text-[#124B35] transition-colors">
          {category.name}
        </h3>
        <span className="text-xs text-[#526059] tabular-nums whitespace-nowrap shrink-0">
          {problemCount} guias
        </span>
      </div>

      <p className="text-sm text-[#526059] leading-relaxed flex-1">
        {category.description}
      </p>

      <div className="mt-4 pt-3 border-t border-[#EEF2EF] inline-flex items-center gap-1.5 text-sm font-semibold text-[#124B35]">
        <span>Ver problemas</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
};
