import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import categoriesData from './categories.json';
import problemsData from './problems.json';
import type { CategoryItem, ProblemItem } from './types';
import { CategoryCard } from './CategoryCard';
import { SearchBar } from './SearchBar';

const categories = categoriesData as CategoryItem[];
const problems = problemsData as ProblemItem[];

export const Categories: React.FC = () => {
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight">
              Categorias de suporte técnico
            </h1>
            <p className="text-base text-[#526059] mt-2 leading-relaxed">
              Escolha uma das 6 áreas técnicas abaixo para consultar todos os
              problemas documentados, causas prováveis e soluções passo a passo.
            </p>
          </div>

          <div className="w-full lg:w-96">
            <SearchBar placeholder="Pesquisar em todas as categorias..." size="compact" />
          </div>
        </div>
      </div>

      {/* Grelha das 6 categorias */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const count = problems.filter(
            (item) => item.categoryId === category.id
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

      {/* Índice rápido por categoria */}
      <section className="pt-8 border-t border-[#E2E7E4]">
        <h2 className="font-display text-2xl font-bold text-[#18221D] mb-6">
          Índice completo de problemas por categoria
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const categoryProblems = problems.filter(
              (p) => p.categoryId === category.id
            );
            return (
              <div
                key={category.id}
                className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6"
              >
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#DCE3DF]">
                  <h3 className="font-display text-lg font-semibold text-[#18221D]">
                    {category.name}
                  </h3>
                  <Link
                    to={`/categorias/${category.slug}`}
                    className="text-xs font-semibold text-[#124B35] hover:underline whitespace-nowrap shrink-0"
                  >
                    Abrir categoria
                  </Link>
                </div>

                <ul className="space-y-2">
                  {categoryProblems.map((prob) => (
                    <li key={prob.id}>
                      <Link
                        to={`/solucao/${prob.slug}`}
                        className="group flex items-center justify-between gap-2 py-1 text-sm text-[#18221D] hover:text-[#124B35] transition-colors"
                      >
                        <span>{prob.title}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#526059] group-hover:text-[#124B35] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
