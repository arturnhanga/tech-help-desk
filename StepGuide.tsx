import React, { useState } from 'react';
import { Check } from 'lucide-react';
import type { ProblemStep } from './types';

interface StepGuideProps {
  steps: ProblemStep[];
}

export const StepGuide: React.FC<StepGuideProps> = ({ steps }) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((n) => n !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  return (
    <ol className="space-y-5">
      {steps.map((step) => {
        const isDone = completedSteps.includes(step.stepNumber);

        return (
          <li
            key={step.stepNumber}
            className={`rounded-xl border p-5 sm:p-6 transition-colors duration-150 ${
              isDone
                ? 'bg-[#F3F5F3]/80 border-[#124B35]/40'
                : 'bg-white border-[#E2E7E4]'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-lg text-sm font-semibold tabular-nums inline-flex items-center justify-center shrink-0 ${
                    isDone
                      ? 'bg-[#124B35] text-white'
                      : 'bg-[#F3F5F3] text-[#124B35] border border-[#D4DDD8]'
                  }`}
                >
                  {step.stepNumber}
                </span>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#18221D]">
                  {step.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => toggleStep(step.stepNumber)}
                aria-pressed={isDone}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  isDone
                    ? 'bg-[#124B35] text-white border-[#124B35]'
                    : 'bg-white text-[#526059] border-[#E2E7E4] hover:border-[#124B35] hover:text-[#124B35]'
                }`}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isDone ? 'Concluído' : 'Marcar passo'}</span>
              </button>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#F3F5F3] rounded-lg p-3.5">
                <dt className="text-xs font-semibold text-[#124B35] mb-1">
                  1. Onde clicar
                </dt>
                <dd className="text-[#18221D] leading-relaxed">{step.whereToClick}</dd>
              </div>

              <div className="bg-[#F3F5F3] rounded-lg p-3.5">
                <dt className="text-xs font-semibold text-[#124B35] mb-1">
                  2. O que procurar
                </dt>
                <dd className="text-[#18221D] leading-relaxed">{step.whatToLookFor}</dd>
              </div>

              <div className="bg-[#F3F5F3] rounded-lg p-3.5">
                <dt className="text-xs font-semibold text-[#124B35] mb-1">
                  3. O que seleccionar
                </dt>
                <dd className="text-[#18221D] leading-relaxed">{step.whatToSelect}</dd>
              </div>

              <div className="bg-[#F3F5F3] rounded-lg p-3.5">
                <dt className="text-xs font-semibold text-[#124B35] mb-1">
                  4. O que fazer a seguir
                </dt>
                <dd className="text-[#18221D] leading-relaxed">{step.nextAction}</dd>
              </div>
            </dl>

            <div className="mt-4 pt-3 border-t border-[#E2E7E4] text-sm">
              <span className="font-semibold text-[#124B35]">Resultado esperado: </span>
              <span className="text-[#526059]">{step.expectedResult}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
