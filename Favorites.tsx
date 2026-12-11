import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, History, Trash2 } from 'lucide-react';
import problemsData from './problems.json';
import type { HistoryEntry, ProblemItem, UserPreferences } from './types';
import {
  clearFavorites,
  clearHistory,
  getFavorites,
  getHistory,
  getPreferences,
  isLocalStorageAvailable,
  savePreferences,
  toggleFavorite,
} from './storage';
import { ProblemCard } from './ProblemCard';
import { UndrawIllustration } from './UndrawIllustration';

const problems = problemsData as ProblemItem[];

export const Favorites: React.FC = () => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => getFavorites());
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>(() =>
    getHistory()
  );
  const [prefs, setPrefs] = useState<UserPreferences>(() => getPreferences());
  const storageAvailable = isLocalStorageAvailable();

  const favoriteProblems = favoriteIds
    .map((id) => problems.find((p) => p.id === id))
    .filter((p): p is ProblemItem => Boolean(p));

  const historyProblems = historyEntries
    .map((entry) => {
      const problem = problems.find((p) => p.id === entry.problemId);
      return problem ? { problem, viewedAt: entry.viewedAt } : null;
    })
    .filter((item): item is { problem: ProblemItem; viewedAt: string } =>
      Boolean(item)
    );

  const handleToggleFavorite = (problemId: string) => {
    setFavoriteIds(toggleFavorite(problemId));
  };

  const handleClearFavorites = () => {
    clearFavorites();
    setFavoriteIds([]);
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistoryEntries([]);
  };

  const handleTextSizeChange = (textSize: 'normal' | 'large') => {
    const next = { ...prefs, textSize };
    setPrefs(next);
    savePreferences(next);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      <div className="space-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight">
          Favoritos, histórico e preferências
        </h1>
        <p className="text-base text-[#526059] max-w-2xl leading-relaxed">
          Os guias guardados e o histórico de consultas ficam armazenados apenas
          neste navegador, sem necessidade de criar conta.
        </p>

        {!storageAvailable && (
          <div className="bg-[#F3F5F3] border border-[#D4DDD8] rounded-xl p-4 text-sm text-[#18221D]">
            O armazenamento local (LocalStorage) parece estar desactivado ou restrito neste navegador. Os seus favoritos e histórico funcionarão apenas durante a sessão actual.
          </div>
        )}
      </div>

      {/* Preferências locais */}
      <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold text-[#18221D]">
            Preferência de leitura
          </h2>
          <p className="text-sm text-[#526059]">
            Ajuste o tamanho do texto para ler as instruções com maior conforto.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E7E4] rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => handleTextSizeChange('normal')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              prefs.textSize === 'normal'
                ? 'bg-[#124B35] text-white'
                : 'text-[#526059] hover:text-[#18221D]'
            }`}
          >
            Texto normal
          </button>
          <button
            type="button"
            onClick={() => handleTextSizeChange('large')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              prefs.textSize === 'large'
                ? 'bg-[#124B35] text-white'
                : 'text-[#526059] hover:text-[#18221D]'
            }`}
          >
            Texto ampliado
          </button>
        </div>
      </section>

      {/* Secção Favoritos */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E7E4] pb-3">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#124B35]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#18221D]">
              Soluções favoritas ({favoriteProblems.length})
            </h2>
          </div>
          {favoriteProblems.length > 0 && (
            <button
              type="button"
              onClick={handleClearFavorites}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526059] hover:text-[#18221D] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Limpar favoritos</span>
            </button>
          )}
        </div>

        {favoriteProblems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProblems.map((problem) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-8 text-center space-y-3">
            <UndrawIllustration variant="empty" className="w-44 h-28 mx-auto" />
            <p className="text-sm text-[#526059]">
              Ainda não guardou nenhum guia nos favoritos. Clique no ícone de marcador em qualquer solução para a guardar aqui.
            </p>
            <Link
              to="/categorias"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#124B35] hover:underline"
            >
              <span>Explorar soluções</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* Secção Histórico */}
      <section id="historico" className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E7E4] pb-3">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#124B35]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#18221D]">
              Histórico de consultas ({historyProblems.length})
            </h2>
          </div>
          {historyProblems.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526059] hover:text-[#18221D] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Limpar histórico</span>
            </button>
          )}
        </div>

        {historyProblems.length > 0 ? (
          <div className="bg-white border border-[#E2E7E4] rounded-xl divide-y divide-[#EEF2EF]">
            {historyProblems.map(({ problem, viewedAt }) => {
              const formattedDate = new Intl.DateTimeFormat('pt-PT', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }).format(new Date(viewedAt));

              return (
                <Link
                  key={problem.id}
                  to={`/solucao/${problem.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-[#F3F5F3] transition-colors"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#18221D]">
                      {problem.title}
                    </p>
                    <p className="text-xs text-[#526059] mt-0.5">
                      {problem.categoryName} · Dificuldade: {problem.difficulty}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#526059] tabular-nums shrink-0">
                    <span>Consultado em {formattedDate}</span>
                    <ArrowRight className="w-4 h-4 text-[#124B35]" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 text-sm text-[#526059] text-center">
            O histórico de consultas ainda está vazio. Sempre que abrir uma solução, ela ficará registada aqui para consulta rápida.
          </div>
        )}
      </section>
    </div>
  );
};
