import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, History } from 'lucide-react';
import categoriesData from './categories.json';
import problemsData from './problems.json';
import type { CategoryItem, ProblemItem } from './types';
import { getFavorites, getHistory, toggleFavorite } from './storage';
import { getGeneralSupportWhatsAppUrl } from './whatsapp';
import { SearchBar } from './SearchBar';
import { CategoryCard } from './CategoryCard';
import { ProblemCard } from './ProblemCard';
import { EditorialImage } from './EditorialImage';
import { WhatsAppButton } from './WhatsAppButton';
import heroTechSupportImg from './hero_tech_support_1796995751830.jpg';

const categories = categoriesData as CategoryItem[];
const problems = problemsData as ProblemItem[];

export const Home: React.FC = () => {
  const [favorites, setFavorites] = useState<string[]>(() => getFavorites());
  const historyCount = getHistory().length;

  const frequentProblems = problems.filter((p) => p.isFrequent).slice(0, 6);

  const handleToggleFavorite = (problemId: string) => {
    setFavorites(toggleFavorite(problemId));
  };

  return (
    <div>
      {/* Secção Principal */}
      <section className="bg-[#F3F5F3] border-b border-[#E2E7E4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#18221D] leading-[1.15] tracking-tight text-balance">
                Encontre soluções para os seus problemas tecnológicos.
              </h1>

              <p className="text-base sm:text-lg text-[#526059] leading-relaxed max-w-2xl">
                Aprenda a resolver problemas de computadores, redes, impressoras,
                telemóveis e aplicações através de explicações simples e práticas.
              </p>

              <div className="pt-2 max-w-2xl">
                <SearchBar placeholder="Que problema está a enfrentar?" size="hero" />
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link
                  to="/categorias"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#124B35] hover:underline"
                >
                  <span>Explorar todas as categorias</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/favoritos"
                  className="inline-flex items-center gap-1.5 text-[#526059] hover:text-[#124B35] transition-colors"
                >
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Favoritos ({favorites.length})
                  </span>
                </Link>
                {historyCount > 0 && (
                  <Link
                    to="/favoritos#historico"
                    className="inline-flex items-center gap-1.5 text-[#526059] hover:text-[#124B35] transition-colors"
                  >
                    <History className="w-4 h-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      Histórico recente ({historyCount})
                    </span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src={heroTechSupportImg}
                alt="Ilustração de suporte técnico e resolução autónoma de problemas no computador"
                fallbackVariant="computadores"
                aspectClass="aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categorias Principais */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18221D] tracking-tight">
              Categorias principais
            </h2>
            <p className="text-sm sm:text-base text-[#526059] mt-1.5">
              Seleccione a área do seu equipamento ou sistema para consultar os guias disponíveis.
            </p>
          </div>
          <Link
            to="/categorias"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#124B35] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Ver todas as categorias</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const count = problems.filter(
              (p) => p.categoryId === category.id
            ).length;
            return (
              <CategoryCard
                key={category.id}
                category={category}
                problemCount={count}
              />
            );
          })}
        </div>
      </section>

      {/* Problemas Frequentes */}
      <section className="bg-[#F3F5F3] border-y border-[#E2E7E4] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18221D] tracking-tight">
                Problemas frequentes
              </h2>
              <p className="text-sm sm:text-base text-[#526059] mt-1.5">
                Os guias mais consultados para resolver falhas comuns no dia-a-dia.
              </p>
            </div>
            <Link
              to="/pesquisa"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#124B35] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Ver todos os {problems.length} guias</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frequentProblems.map((problem) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                isFavorite={favorites.includes(problem.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Secção de Ajuda */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14">
        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-2xl font-bold text-[#18221D] tracking-tight">
              Não encontrou a solução que procura?
            </h2>
            <p className="text-sm sm:text-base text-[#526059] leading-relaxed">
              Consulte as restantes categorias técnicas ou entre em contacto
              directo com o suporte técnico pelo WhatsApp. Se precisar de
              assistência presencial ou avançada, pode também explorar os
              serviços divulgados por técnicos ou a área VIP.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <WhatsAppButton
              href={getGeneralSupportWhatsAppUrl()}
              label="Contactar suporte técnico"
            />
            <Link
              to="/categorias"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg border border-[#D4DDD8] text-[#18221D] bg-white hover:bg-[#F3F5F3] transition-colors whitespace-nowrap shrink-0"
            >
              Consultar categorias
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
