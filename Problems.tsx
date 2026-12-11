import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import categoriesData from './categories.json';
import problemsData from './problems.json';
import type { CategoryItem, ProblemItem } from './types';
import { searchProblems } from './search';
import { getFavorites, toggleFavorite } from './storage';
import { SearchBar } from './SearchBar';
import { ProblemCard } from './ProblemCard';
import { UndrawIllustration } from './UndrawIllustration';

const categories = categoriesData as CategoryItem[];
const problems = problemsData as ProblemItem[];

export const Problems: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>(
    slug ?? ''
  );
  const [favorites, setFavorites] = useState<string[]>(() => getFavorites());

  const activeCategory = slug
    ? categories.find((c) => c.slug === slug)
    : selectedCategoryFilter
    ? categories.find((c) => c.id === selectedCategoryFilter)
    : undefined;

  const effectiveCategoryId = slug ?? selectedCategoryFilter;
  const activeQuery = slug ? localQuery : searchParams.get('q') ?? localQuery;

  const results = useMemo(() => {
    return searchProblems(problems, activeQuery, effectiveCategoryId || undefined);
  }, [activeQuery, effectiveCategoryId]);

  const handleToggleFavorite = (problemId: string) => {
    setFavorites(toggleFavorite(problemId));
  };

  const handleSearchSubmit = (nextQuery: string) => {
    setLocalQuery(nextQuery);
    if (!slug) {
      if (nextQuery) {
        setSearchParams({ q: nextQuery });
      } else {
        setSearchParams({});
      }
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-medium text-[#124B35] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao início</span>
          </Link>
          <span className="text-[#B9C9C0]" aria-hidden="true">
            /
          </span>
          <Link
            to="/categorias"
            className="text-[#526059] hover:text-[#124B35] transition-colors"
          >
            Categorias
          </Link>
          {activeCategory && (
            <>
              <span className="text-[#B9C9C0]" aria-hidden="true">
                /
              </span>
              <span className="text-[#18221D] font-medium">
                {activeCategory.name}
              </span>
            </>
          )}
        </div>

        <div className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18221D] tracking-tight">
              {activeCategory
                ? activeCategory.name
                : 'Pesquisa de soluções técnicas'}
            </h1>
            <p className="text-sm sm:text-base text-[#526059] leading-relaxed">
              {activeCategory
                ? activeCategory.description
                : 'Pesquise por nome do problema, categoria, sintomas ou palavras-chave para abrir o guia passo a passo.'}
            </p>
          </div>

          <div className="w-full lg:w-[420px] shrink-0">
            <SearchBar
              initialQuery={activeQuery}
              onSearchSubmit={handleSearchSubmit}
              placeholder={
                activeCategory
                  ? `Pesquisar em ${activeCategory.shortName}...`
                  : 'Que problema está a enfrentar?'
              }
              size="compact"
            />
          </div>
        </div>
      </div>

      {/* Navegação entre categorias */}
      <div className="flex flex-wrap items-center gap-2" role="navigation" aria-label="Filtrar por categoria">
        {slug ? (
          <>
            <Link
              to="/categorias"
              className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#F3F5F3] text-[#526059] hover:text-[#124B35] transition-colors whitespace-nowrap shrink-0"
            >
              Todas as categorias
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categorias/${cat.slug}`}
                onClick={() => setLocalQuery('')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  cat.slug === slug
                    ? 'bg-[#124B35] text-white'
                    : 'bg-[#F3F5F3] text-[#526059] hover:text-[#124B35]'
                }`}
              >
                {cat.shortName}
              </Link>
            ))}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setSelectedCategoryFilter('')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategoryFilter === ''
                  ? 'bg-[#124B35] text-white'
                  : 'bg-[#F3F5F3] text-[#526059] hover:text-[#124B35]'
              }`}
            >
              Todas ({problems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryFilter(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategoryFilter === cat.id
                    ? 'bg-[#124B35] text-white'
                    : 'bg-[#F3F5F3] text-[#526059] hover:text-[#124B35]'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </>
        )}
      </div>

      {/* Contagem e resultados */}
      <div className="flex items-center justify-between border-b border-[#E2E7E4] pb-3 text-sm text-[#526059]">
        <p className="tabular-nums">
          {results.length === 1
            ? '1 solução encontrada'
            : `${results.length} soluções encontradas`}
          {activeQuery ? ` para “${activeQuery}”` : ''}
        </p>
        {activeQuery && (
          <button
            type="button"
            onClick={() => handleSearchSubmit('')}
            className="text-xs font-semibold text-[#124B35] hover:underline"
          >
            Limpar filtro de pesquisa
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              isFavorite={favorites.includes(problem.id)}
              onToggleFavorite={handleToggleFavorite}
              showCategory={!slug}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-4">
          <UndrawIllustration variant="empty" className="w-56 h-36 mx-auto" />
          <h2 className="font-display text-xl font-semibold text-[#18221D]">
            Nenhum resultado encontrado
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Não encontrámos guias correspondentes a “{activeQuery}”. Tente usar
            termos mais simples (por exemplo: “lento”, “Wi-Fi”, “impressora”,
            “bateria” ou “Windows”) ou explore as categorias disponíveis.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setLocalQuery('');
                setSelectedCategoryFilter('');
                if (!slug) setSearchParams({});
              }}
              className="px-4 py-2.5 rounded-lg bg-[#124B35] text-white text-sm font-semibold hover:bg-[#0D3A29] transition-colors"
            >
              Ver todos os guias
            </button>
            <Link
              to="/categorias"
              className="px-4 py-2.5 rounded-lg bg-white border border-[#D4DDD8] text-sm font-semibold text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
            >
              Ir para categorias
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
