import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  ExternalLink,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import problemsData from './problems.json';
import type { FeedbackVote, ProblemItem } from './types';
import {
  getProblemFeedback,
  isFavorite,
  recordHistory,
  setProblemFeedback,
  toggleFavorite,
} from './storage';
import { getGeneralSupportWhatsAppUrl } from './whatsapp';
import { StepGuide } from './StepGuide';
import { ProblemCard } from './ProblemCard';
import { UndrawIllustration } from './UndrawIllustration';
import { WhatsAppButton } from './WhatsAppButton';

const problems = problemsData as ProblemItem[];

export const Solution: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const problem = problems.find((p) => p.slug === slug);

  const [savedFavorite, setSavedFavorite] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackVote | null>(null);

  useEffect(() => {
    if (!problem) return;
    recordHistory(problem.id);
    setSavedFavorite(isFavorite(problem.id));
    setFeedback(getProblemFeedback(problem.id));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [problem]);

  if (!problem) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <UndrawIllustration variant="empty" className="w-60 h-40 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-[#18221D]">
          Guia não encontrado
        </h1>
        <p className="text-sm text-[#526059]">
          A solução solicitada não existe ou foi movida. Consulte as categorias
          para encontrar o problema pretendido.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/categorias"
            className="px-4 py-2.5 rounded-lg bg-[#124B35] text-white text-sm font-semibold hover:bg-[#0D3A29] transition-colors"
          >
            Explorar categorias
          </Link>
          <Link
            to="/"
            className="px-4 py-2.5 rounded-lg border border-[#D4DDD8] text-sm font-semibold text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    );
  }

  const relatedProblems = problems.filter((p) =>
    problem.relatedIds.includes(p.id)
  );

  const handleToggleFavorite = () => {
    const next = toggleFavorite(problem.id);
    setSavedFavorite(next.includes(problem.id));
  };

  const handleFeedback = (vote: FeedbackVote) => {
    setProblemFeedback(problem.id, vote);
    setFeedback(vote);
  };

  return (
    <article className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      {/* Navegação superior */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav
          aria-label="Caminho de navegação"
          className="flex flex-wrap items-center gap-2 text-sm text-[#526059]"
        >
          <Link to="/" className="hover:text-[#124B35] transition-colors">
            Início
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/categorias/${problem.categoryId}`}
            className="hover:text-[#124B35] transition-colors"
          >
            {problem.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#18221D] font-medium truncate max-w-xs sm:max-w-md">
            {problem.title}
          </span>
        </nav>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>
      </div>

      {/* Cabeçalho do problema */}
      <header className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="text-xs text-[#526059] flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#124B35]">
              {problem.categoryName}
            </span>
            <span aria-hidden="true">·</span>
            <span>Dificuldade: {problem.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Tempo estimado: {problem.estimatedTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>Aplica-se a: {problem.appliesTo}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#18221D] tracking-tight leading-tight text-balance">
            {problem.title}
          </h1>

          <p className="text-base text-[#526059] leading-relaxed">
            {problem.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleFavorite}
              aria-pressed={savedFavorite}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
                savedFavorite
                  ? 'bg-[#124B35] text-white border-[#124B35]'
                  : 'bg-white text-[#18221D] border-[#D4DDD8] hover:border-[#124B35] hover:text-[#124B35]'
              }`}
            >
              <Bookmark
                className="w-4 h-4"
                fill={savedFavorite ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>
                {savedFavorite ? 'Guardado nos favoritos' : 'Guardar nos favoritos'}
              </span>
            </button>

            <span className="text-xs text-[#526059]">
              Conteúdo verificado em {problem.verifiedDate}
            </span>
          </div>
        </div>

        <div className="md:col-span-4 bg-white border border-[#E2E7E4] rounded-lg p-4">
          <UndrawIllustration
            variant={problem.illustrationKey}
            className="w-full h-36"
          />
        </div>
      </header>

      {/* Avisos de segurança */}
      {problem.safetyWarnings.length > 0 && (
        <section
          aria-labelledby="safety-heading"
          className="bg-[#F3F5F3] border border-[#D4DDD8] rounded-xl p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="w-5 h-5 text-[#124B35] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h2
                id="safety-heading"
                className="font-display text-base font-semibold text-[#18221D]"
              >
                Avisos de segurança antes de começar
              </h2>
              <ul className="space-y-1.5 text-sm text-[#18221D] list-disc pl-5">
                {problem.safetyWarnings.map((warning, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {warning}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Causas e Sintomas */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Possíveis causas
          </h2>
          <ul className="space-y-2 text-sm text-[#526059] list-disc pl-5">
            {problem.causes.map((cause, idx) => (
              <li key={idx} className="leading-relaxed">
                {cause}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Sintomas comuns
          </h2>
          <ul className="space-y-2 text-sm text-[#526059] list-disc pl-5">
            {problem.symptoms.map((symptom, idx) => (
              <li key={idx} className="leading-relaxed">
                {symptom}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Soluções recomendadas */}
      <section className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#18221D]">
          Soluções recomendadas
        </h2>
        <ul className="space-y-2 text-sm text-[#18221D] list-disc pl-5">
          {problem.recommendedSolutions.map((sol, idx) => (
            <li key={idx} className="leading-relaxed">
              {sol}
            </li>
          ))}
        </ul>
      </section>

      {/* Procedimentos passo a passo */}
      <section aria-labelledby="steps-heading" className="space-y-5">
        <div>
          <h2
            id="steps-heading"
            className="font-display text-2xl font-bold text-[#18221D] tracking-tight"
          >
            Procedimento passo a passo
          </h2>
          <p className="text-sm text-[#526059] mt-1">
            Siga cada etapa pela ordem indicada. Pode marcar cada passo concluído para acompanhar o progresso.
          </p>
        </div>

        <StepGuide steps={problem.steps} />
      </section>

      {/* Avaliação da explicação */}
      <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#18221D]">
              Esta explicação resolveu o seu problema?
            </h2>
            <p className="text-sm text-[#526059] mt-0.5">
              A sua avaliação fica guardada localmente neste navegador para sua referência.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleFeedback('helpful')}
              aria-pressed={feedback === 'helpful'}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap ${
                feedback === 'helpful'
                  ? 'bg-[#124B35] text-white border-[#124B35]'
                  : 'bg-white text-[#18221D] border-[#D4DDD8] hover:border-[#124B35]'
              }`}
            >
              <ThumbsUp className="w-4 h-4" aria-hidden="true" />
              <span>Sim, ajudou</span>
            </button>

            <button
              type="button"
              onClick={() => handleFeedback('not_helpful')}
              aria-pressed={feedback === 'not_helpful'}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap ${
                feedback === 'not_helpful'
                  ? 'bg-[#18221D] text-white border-[#18221D]'
                  : 'bg-white text-[#18221D] border-[#D4DDD8] hover:border-[#18221D]'
              }`}
            >
              <ThumbsDown className="w-4 h-4" aria-hidden="true" />
              <span>Não resolveu</span>
            </button>
          </div>
        </div>

        {feedback === 'helpful' && (
          <p className="text-sm text-[#124B35] font-medium pt-2 border-t border-[#DCE3DF]">
            Obrigado pela sua avaliação. Ficamos satisfeitos por o guia ter sido útil.
          </p>
        )}

        {feedback === 'not_helpful' && (
          <div className="pt-3 border-t border-[#DCE3DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#526059]">
              Se o problema persistir após seguir todos os passos, pode procurar um técnico ou contactar o suporte pelo WhatsApp.
            </p>
            <WhatsAppButton
              href={getGeneralSupportWhatsAppUrl(problem.title)}
              label="Pedir apoio no WhatsApp"
              variant="outline"
            />
          </div>
        )}
      </section>

      {/* Referências oficiais */}
      <section className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#18221D]">
          Referências oficiais e credibilidade
        </h2>
        <p className="text-xs text-[#526059]">
          Sistema aplicável: {problem.appliesTo} · Verificado em {problem.verifiedDate}
        </p>
        <ul className="space-y-2 pt-1">
          {problem.sources.map((source) => (
            <li key={source.name}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
              >
                <span>{source.name}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Conteúdos relacionados */}
      {relatedProblems.length > 0 && (
        <section className="pt-4 border-t border-[#E2E7E4] space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#18221D] tracking-tight">
            Conteúdos relacionados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProblems.map((rel) => (
              <ProblemCard
                key={rel.id}
                problem={rel}
                isFavorite={isFavorite(rel.id)}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
