import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { ProblemItem } from './types';

interface ProblemCardProps {
  problem: ProblemItem;
  isFavorite?: boolean;
  onToggleFavorite?: (problemId: string) => void;
  showCategory?: boolean;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  isFavorite = false,
  onToggleFavorite,
  showCategory = true,
}) => {
  return (
    <article className="group flex flex-col justify-between bg-white border border-[#E2E7E4] rounded-xl p-5 hover:border-[#124B35]/50 transition-colors duration-150">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="text-xs text-[#526059] flex flex-wrap items-center gap-x-2 gap-y-1">
            {showCategory && <span>{problem.categoryName}</span>}
            {showCategory && <span aria-hidden="true">·</span>}
            <span>Dificuldade: {problem.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{problem.estimatedTime}</span>
          </div>

          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(problem.id)}
              aria-label={
                isFavorite
                  ? `Remover "${problem.title}" dos favoritos`
                  : `Guardar "${problem.title}" nos favoritos`
              }
              aria-pressed={isFavorite}
              className={`p-1.5 rounded-md transition-colors shrink-0 ${
                isFavorite
                  ? 'text-[#124B35] bg-[#E8F0EC]'
                  : 'text-[#526059] hover:text-[#124B35] hover:bg-[#F3F5F3]'
              }`}
            >
              <Bookmark
                className="w-4 h-4"
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </button>
          )}
        </div>

        <Link to={`/solucao/${problem.slug}`} className="block">
          <h3 className="font-display text-base font-semibold text-[#18221D] group-hover:text-[#124B35] transition-colors leading-snug mb-2">
            {problem.title}
          </h3>
          <p className="text-sm text-[#526059] leading-relaxed">
            {problem.shortDescription}
          </p>
        </Link>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EEF2EF]">
        <Link
          to={`/solucao/${problem.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#124B35] hover:underline"
        >
          <span>Abrir solução</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
};
