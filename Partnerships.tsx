import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import {
  OFFICIAL_PHONE_DISPLAY,
  getPartnershipWhatsAppUrl,
} from './whatsapp';
import { EditorialImage } from './EditorialImage';
import { WhatsAppButton } from './WhatsAppButton';
import partnershipsCollabImg from './partnerships_collab_1796995752180.jpg';

const proposalTypes = [
  'Divulgação de produtos',
  'Divulgação de serviços',
  'Parcerias comerciais',
  'Sugestões de melhoria',
  'Colaborações tecnológicas',
];

export const Partnerships: React.FC = () => {
  const [selectedType, setSelectedType] = useState(proposalTypes[0]);
  const [organization, setOrganization] = useState('');
  const [details, setDetails] = useState('');

  const customWhatsAppUrl = getPartnershipWhatsAppUrl({
    type: selectedType,
    organization: organization.trim(),
    details: details.trim(),
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>

      {/* Cabeçalho da página */}
      <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#124B35]">
            Empresas, lojas e comunidade
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight text-balance">
            Parcerias e sugestões
          </h1>
          <p className="text-base text-[#18221D] leading-relaxed">
            Tem uma empresa, loja de informática ou serviço tecnológico? Gostaria
            de divulgar os seus produtos ou estabelecer uma parceria com o
            TechHelp? Entre em contacto connosco.
          </p>
          <p className="text-sm text-[#526059]">
            Toda a divulgação comercial e todas as parcerias são analisadas e
            negociadas directamente com o responsável através do WhatsApp{' '}
            <span className="font-semibold text-[#18221D] tabular-nums">
              {OFFICIAL_PHONE_DISPLAY}
            </span>
            .
          </p>
          <div className="pt-1">
            <WhatsAppButton
              href={getPartnershipWhatsAppUrl()}
              label="Apresentar proposta pelo WhatsApp"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={partnershipsCollabImg}
            alt="Ilustração de parceria tecnológica e colaboração empresarial"
            fallbackVariant="programas-aplicacoes"
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Tipos de propostas aceites + Formulário preparador para WhatsApp */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#18221D]">
            Modalidades de colaboração
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Recebemos propostas nas seguintes áreas para fortalecer o ecossistema
            de suporte técnico:
          </p>
          <ul className="space-y-3 pt-1">
            {proposalTypes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-[#18221D]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#124B35] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E2E7E4] rounded-xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#18221D]">
              Preparar proposta ou sugestão
            </h2>
            <p className="text-sm text-[#526059] mt-1">
              Preencha os campos abaixo para gerar automaticamente a sua mensagem
              estruturada e enviá-la pelo WhatsApp.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="proposal-type"
                className="block text-sm font-medium text-[#18221D] mb-1.5"
              >
                Finalidade do contacto
              </label>
              <select
                id="proposal-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DDD8] bg-white text-sm text-[#18221D] focus:border-[#124B35] focus:outline-none"
              >
                {proposalTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="proposal-org"
                className="block text-sm font-medium text-[#18221D] mb-1.5"
              >
                Nome, empresa ou loja (opcional)
              </label>
              <input
                id="proposal-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Ex.: Loja InfoTech Luanda ou o seu nome"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DDD8] bg-white text-sm text-[#18221D] placeholder:text-[#6B7A72] focus:border-[#124B35] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="proposal-details"
                className="block text-sm font-medium text-[#18221D] mb-1.5"
              >
                Resumo da proposta ou sugestão
              </label>
              <textarea
                id="proposal-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Descreva brevemente os produtos, serviços ou sugestões que pretende partilhar..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DDD8] bg-white text-sm text-[#18221D] placeholder:text-[#6B7A72] focus:border-[#124B35] focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <WhatsAppButton
                href={customWhatsAppUrl}
                label="Apresentar proposta pelo WhatsApp"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
