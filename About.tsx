import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ShieldCheck, Target } from 'lucide-react';
import {
  OFFICIAL_PHONE_DISPLAY,
  getGeneralSupportWhatsAppUrl,
} from './whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

export const About: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>

      <header className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-10 space-y-4">
        <p className="text-xs font-semibold text-[#124B35]">
          Sobre a plataforma
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight">
          TechHelp
        </h1>
        <p className="text-base sm:text-lg text-[#18221D] leading-relaxed">
          O TechHelp é uma plataforma de suporte técnico e autoajuda que tem
          como finalidade facilitar a identificação e resolução de problemas
          tecnológicos através de explicações simples, orientações práticas e
          conteúdos técnicos organizados.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <Target className="w-5 h-5 text-[#124B35]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Nossa missão
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Facilitar o acesso ao conhecimento tecnológico e ajudar os
            utilizadores a resolver problemas de forma autónoma.
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <BookOpen className="w-5 h-5 text-[#124B35]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Fontes oficiais
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Todos os guias seguem documentação oficial de fabricantes e
            programadores (Microsoft Support, Google Help, HP, Dell e Lenovo),
            com linguagem simples e avisos de segurança claros.
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <ShieldCheck className="w-5 h-5 text-[#124B35]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Acesso público e simples
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Não precisa de criar conta para pesquisar soluções, guardar
            favoritos ou consultar o histórico neste navegador.
          </p>
        </div>
      </section>

      <section className="bg-white border border-[#E2E7E4] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#18221D]">
            Contacto oficial
          </h2>
          <p className="text-sm text-[#526059]">
            Atendimento para dúvidas, divulgação de técnicos, parcerias e acesso
            VIP pelo número{' '}
            <span className="font-semibold text-[#18221D] tabular-nums">
              {OFFICIAL_PHONE_DISPLAY}
            </span>
            .
          </p>
        </div>

        <WhatsAppButton
          href={getGeneralSupportWhatsAppUrl()}
          label="Falar pelo WhatsApp"
        />
      </section>
    </div>
  );
};
