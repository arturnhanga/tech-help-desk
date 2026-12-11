import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import problemsData from './problems.json';
import type { ProblemItem } from './types';
import { getSearchSuggestions } from './search';

const problems = problemsData as ProblemItem[];

interface SearchBarProps {
  initialQuery?: string;
  onSearchSubmit?: (query: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  size?: 'hero' | 'compact';
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  onSearchSubmit,
  placeholder = 'Que problema está a enfrentar?',
  autoFocus = false,
  size = 'hero',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const suggestions = getSearchSuggestions(problems, query, 6);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const submitSearch = (targetQuery: string) => {
    setIsOpen(false);
    const trimmed = targetQuery.trim();
    if (onSearchSubmit) {
      onSearchSubmit(trimmed);
    } else {
      navigate(trimmed ? `/pesquisa?q=${encodeURIComponent(trimmed)}` : '/pesquisa');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      setIsOpen(false);
      navigate(`/solucao/${suggestions[activeIndex].slug}`);
      return;
    }
    submitSearch(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const paddingClass = size === 'hero' ? 'py-3.5 pl-12 pr-28' : 'py-2.5 pl-11 pr-24';

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Pesquisar problemas técnicos">
        <div className="relative flex items-center">
          <Search
            className="w-5 h-5 text-[#526059] absolute left-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-autocomplete="list"
            aria-expanded={isOpen && suggestions.length > 0}
            className={`w-full ${paddingClass} bg-white border border-[#D4DDD8] rounded-lg text-base text-[#18221D] placeholder:text-[#6B7A72] focus:border-[#124B35] focus:outline-none shadow-xs transition-colors`}
          />

          <div className="absolute right-2 flex items-center gap-1.5">
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveIndex(-1);
                  if (onSearchSubmit) onSearchSubmit('');
                }}
                aria-label="Limpar pesquisa"
                className="p-1.5 rounded-md text-[#526059] hover:text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="px-3.5 py-2 rounded-md bg-[#124B35] text-white text-xs sm:text-sm font-semibold hover:bg-[#0D3A29] transition-colors whitespace-nowrap shrink-0"
            >
              Pesquisar
            </button>
          </div>
        </div>
      </form>

      {isOpen && query.trim().length >= 2 && (
        <div
          role="listbox"
          aria-label="Sugestões de pesquisa"
          className="absolute left-0 right-0 mt-2 bg-white border border-[#E2E7E4] rounded-lg shadow-lg z-30 overflow-hidden"
        >
          {suggestions.length > 0 ? (
            <div className="divide-y divide-[#EEF2EF]">
              {suggestions.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`/solucao/${item.slug}`);
                  }}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors ${
                    idx === activeIndex ? 'bg-[#F3F5F3]' : 'hover:bg-[#F3F5F3]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#18221D] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#526059] truncate mt-0.5">
                      {item.categoryName} · {item.shortDescription}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#124B35] shrink-0" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => submitSearch(query)}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#124B35] bg-[#F3F5F3] hover:bg-[#E8F0EC] transition-colors"
              >
                Ver todos os resultados para “{query.trim()}”
              </button>
            </div>
          ) : (
            <div className="px-4 py-4 text-sm text-[#526059]">
              Não encontrámos sugestões directas para “{query.trim()}”. Prima Enter para pesquisar em todo o catálogo.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
