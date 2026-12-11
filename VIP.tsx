import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import premiumData from './premium.json';
import type { PremiumGuide } from './types';
import { getVipAccess, revokeVipAccess } from './storage';
import { getVipUnlockWhatsAppUrl } from './whatsapp';
import { EditorialImage } from './EditorialImage';
import { StepGuide } from './StepGuide';
import { WhatsAppButton } from './WhatsAppButton';
import vipAdvancedGuideImg from './vip_advanced_guide_1796995750816.jpg';

const premiumGuides = premiumData as PremiumGuide[];

export const VIP: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [vipAccess, setVipAccess] = useState(() => getVipAccess());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const handleLogout = () => {
    revokeVipAccess();
    setVipAccess(null);
    if (slug) {
      navigate('/vip');
    }
  };

  // Estado não desbloqueado: Página pública de apresentação do TechHelp VIP
  if (!vipAccess) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>

        <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#124B35]">
              TechHelp VIP · Acesso vitalício
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight text-balance">
              Conteúdos técnicos avançados para domínio completo de informática
            </h1>
            <p className="text-base text-[#18221D] leading-relaxed">
              Desbloqueie o TechHelp VIP e tenha acesso a conteúdos técnicos
              exclusivos, explicações aprofundadas e guias avançados de
              informática. Faça um único pagamento de 10.000 Kz e obtenha acesso
              vitalício.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="bg-white border border-[#E2E7E4] rounded-lg p-4">
                <p className="text-xs text-[#526059]">Preço</p>
                <p className="font-display text-2xl font-bold text-[#124B35] tabular-nums mt-1">
                  10.000 Kz
                </p>
              </div>
              <div className="bg-white border border-[#E2E7E4] rounded-lg p-4">
                <p className="text-xs text-[#526059]">Tipo de pagamento</p>
                <p className="font-display text-base font-bold text-[#18221D] mt-1.5">
                  Pagamento único
                </p>
              </div>
              <div className="bg-white border border-[#E2E7E4] rounded-lg p-4">
                <p className="text-xs text-[#526059]">Duração</p>
                <p className="font-display text-base font-bold text-[#18221D] mt-1.5">
                  Vitalício · Sem mensalidades
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                href={getVipUnlockWhatsAppUrl()}
                label="Desbloquear VIP"
              />
              <Link
                to="/vip/login"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-[#D4DDD8] bg-white text-[#18221D] hover:bg-[#F3F5F3] transition-colors whitespace-nowrap shrink-0"
              >
                <Lock className="w-4 h-4 text-[#124B35]" aria-hidden="true" />
                <span>Entrar na Área VIP</span>
              </Link>
            </div>

            <p className="text-xs text-[#526059] leading-relaxed">
              O acesso só é desbloqueado após contacto e confirmação do
              pagamento junto do responsável. Não existem renovações nem taxas
              mensais.
            </p>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src={vipAdvancedGuideImg}
              alt="Ilustração de diagnóstico avançado, partições e segurança informática VIP"
              fallbackVariant="sistemas-operativos"
              aspectClass="aspect-video"
            />
          </div>
        </section>

        {/* Catálogo dos conteúdos incluídos no VIP */}
        <section className="space-y-6">
          <div className="border-b border-[#E2E7E4] pb-3">
            <h2 className="font-display text-2xl font-bold text-[#18221D]">
              O que está incluído na Área VIP ({premiumGuides.length} guias avançados)
            </h2>
            <p className="text-sm text-[#526059] mt-1">
              Manuais exclusivos com diagnósticos técnicos profundos, comandos
              oficiais e boas práticas de manutenção e recuperação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumGuides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="text-xs text-[#526059] flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#124B35]">
                      {guide.topic}
                    </span>
                    <span className="tabular-nums">{guide.estimatedTime}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#18221D]">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-[#526059] leading-relaxed">
                    {guide.shortDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EEF2EF] flex items-center justify-between text-xs text-[#526059]">
                  <span>Nível: {guide.difficulty}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#124B35]">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Exclusivo VIP</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Estado desbloqueado: Detalhe de um guia VIP específico
  if (slug) {
    const activeGuide = premiumGuides.find((g) => g.slug === slug);

    if (!activeGuide) {
      return (
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#18221D]">
            Guia VIP não encontrado
          </h1>
          <Link
            to="/vip"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#124B35] text-white text-sm font-semibold"
          >
            Voltar à Área VIP
          </Link>
        </div>
      );
    }

    return (
      <article className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/vip"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar aos conteúdos VIP</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4DDD8] text-xs font-semibold text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Terminar sessão VIP</span>
          </button>
        </div>

        <header className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-8 space-y-4">
          <div className="text-xs text-[#526059] flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#124B35]">
              Área VIP · {activeGuide.topic}
            </span>
            <span aria-hidden="true">·</span>
            <span>Nível: {activeGuide.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Tempo estimado: {activeGuide.estimatedTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>Aplica-se a: {activeGuide.appliesTo}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#18221D] tracking-tight text-balance">
            {activeGuide.title}
          </h1>

          <p className="text-base text-[#526059] leading-relaxed">
            {activeGuide.description}
          </p>
        </header>

        {activeGuide.safetyWarnings.length > 0 && (
          <section className="bg-[#F3F5F3] border border-[#D4DDD8] rounded-xl p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="w-5 h-5 text-[#124B35] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <h2 className="font-display text-base font-semibold text-[#18221D]">
                  Avisos técnicos de segurança
                </h2>
                <ul className="space-y-1.5 text-sm text-[#18221D] list-disc pl-5">
                  {activeGuide.safetyWarnings.map((warning, idx) => (
                    <li key={idx}>{warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#18221D]">
              Pré-requisitos
            </h2>
            <ul className="space-y-2 text-sm text-[#526059] list-disc pl-5">
              {activeGuide.prerequisites.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#18221D]">
              Lista de verificação diagnóstica
            </h2>
            <ul className="space-y-2 text-sm text-[#526059] list-disc pl-5">
              {activeGuide.diagnosticChecklist.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#18221D]">
            Procedimento técnico avançado
          </h2>
          <StepGuide steps={activeGuide.steps} />
        </section>

        <section className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#18221D]">
            Referências oficiais
          </h2>
          <p className="text-xs text-[#526059]">
            Sistema aplicável: {activeGuide.appliesTo} · Verificado em{' '}
            {activeGuide.verifiedDate}
          </p>
          <ul className="space-y-2 pt-1">
            {activeGuide.sources.map((src) => (
              <li key={src.name}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
                >
                  <span>{src.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    );
  }

  // Estado desbloqueado: Painel principal da Área VIP
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4DDD8] bg-white text-sm font-semibold text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Terminar sessão</span>
        </button>
      </div>

      <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#124B35]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Acesso VIP autorizado localmente neste navegador</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight">
            Área VIP — Conteúdos Técnicos Exclusivos
          </h1>
          <p className="text-base text-[#526059] leading-relaxed">
            Consulte todos os {premiumGuides.length} guias avançados de
            diagnóstico, manutenção preventiva e correctiva, recuperação de
            sistemas, redes e segurança informática.
          </p>
          <p className="text-xs text-[#526059] bg-white border border-[#E2E7E4] rounded-lg p-3 leading-relaxed">
            Nota de arquitectura: Esta sessão utiliza autorização local no
            navegador (LocalStorage), sem servidor nem base de dados. Para
            sincronização de acesso vitalício entre vários dispositivos, é
            necessária validação externa no servidor.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={vipAdvancedGuideImg}
            alt="Área exclusiva VIP com guias técnicos avançados"
            fallbackVariant="sistemas-operativos"
            aspectClass="aspect-video"
          />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#18221D]">
          Guias avançados disponíveis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumGuides.map((guide) => (
            <Link
              key={guide.id}
              to={`/vip/${guide.slug}`}
              className="group bg-white border border-[#E2E7E4] rounded-xl p-6 hover:border-[#124B35]/60 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-[#526059] flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#124B35]">
                    {guide.topic}
                  </span>
                  <span>{guide.difficulty}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#18221D] group-hover:text-[#124B35] transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-[#526059] leading-relaxed">
                  {guide.shortDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EEF2EF] flex items-center justify-between text-sm font-semibold text-[#124B35]">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#526059] font-normal tabular-nums">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#124B35]" aria-hidden="true" />
                  <span>{guide.estimatedTime}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>Abrir guia</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
