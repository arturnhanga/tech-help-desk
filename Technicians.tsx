import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Wrench } from 'lucide-react';
import techniciansData from './technicians.json';
import type { TechnicianListing } from './types';
import {
  OFFICIAL_PHONE_DISPLAY,
  getTechnicianWhatsAppUrl,
} from './whatsapp';
import { EditorialImage } from './EditorialImage';
import { WhatsAppButton } from './WhatsAppButton';
import techniciansNetworkImg from './technicians_network_1796995750833.jpg';

const technicians = techniciansData as TechnicianListing[];

export const Technicians: React.FC = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>

      {/* Secção de apresentação para divulgação */}
      <section className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#124B35]">
            Espaço para profissionais de informática
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18221D] tracking-tight text-balance">
            Divulgue os seus serviços
          </h1>
          <p className="text-base text-[#18221D] leading-relaxed">
            É técnico de informática e pretende divulgar os seus serviços no
            TechHelp? Entre em contacto connosco e apresente a sua proposta de
            divulgação.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="bg-white border border-[#E2E7E4] rounded-lg p-4">
              <p className="text-xs text-[#526059]">Valor da divulgação</p>
              <p className="font-display text-2xl font-bold text-[#124B35] tabular-nums mt-1">
                1.000 Kz
              </p>
              <p className="text-xs text-[#526059] mt-1">
                Publicação efectuada após contacto e confirmação do pagamento.
              </p>
            </div>

            <div className="bg-white border border-[#E2E7E4] rounded-lg p-4">
              <p className="text-xs text-[#526059]">Telefone / WhatsApp oficial</p>
              <p className="font-display text-lg font-bold text-[#18221D] tabular-nums mt-1">
                {OFFICIAL_PHONE_DISPLAY}
              </p>
              <p className="text-xs text-[#526059] mt-1">
                Envie o seu nome, especialidade, descrição e localização.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <WhatsAppButton
              href={getTechnicianWhatsAppUrl()}
              label="Contactar para divulgação"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={techniciansNetworkImg}
            alt="Ilustração de técnico de informática a prestar assistência técnica"
            fallbackVariant="computadores"
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Como funciona a divulgação */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-[#124B35] tabular-nums">
            01. Contacto inicial
          </p>
          <h2 className="font-display text-base font-semibold text-[#18221D]">
            Envie os dados do seu serviço
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Contacte pelo WhatsApp {OFFICIAL_PHONE_DISPLAY} indicando o seu
            nome, especialidade técnica, resumo dos serviços, contacto e
            localização.
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-[#124B35] tabular-nums">
            02. Confirmação do pagamento
          </p>
          <h2 className="font-display text-base font-semibold text-[#18221D]">
            Taxa única de 1.000 Kz
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Após acordar os detalhes da publicação com o responsável, efectua o
            pagamento de 1.000 Kz e envia o comprovativo pelo WhatsApp.
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-[#124B35] tabular-nums">
            03. Publicação no portal
          </p>
          <h2 className="font-display text-base font-semibold text-[#18221D]">
            Visibilidade para quem procura ajuda
          </h2>
          <p className="text-sm text-[#526059] leading-relaxed">
            Depois de confirmado o pagamento, o seu perfil é inserido nesta
            secção oficial do TechHelp com os seus dados de contacto directo.
          </p>
        </div>
      </section>

      {/* Lista de técnicos divulgados */}
      <section className="space-y-6">
        <div className="border-b border-[#E2E7E4] pb-3">
          <h2 className="font-display text-2xl font-bold text-[#18221D]">
            Técnicos divulgados
          </h2>
          <p className="text-sm text-[#526059] mt-1">
            Profissionais inseridos manualmente após confirmação com a administração do TechHelp.
          </p>
        </div>

        {technicians.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicians.map((tech) => (
              <article
                key={tech.id}
                className="bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#124B35]">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tech.specialty}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#18221D]">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-[#526059] leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EEF2EF] space-y-1.5 text-sm text-[#18221D]">
                  <p className="inline-flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#124B35]" aria-hidden="true" />
                    <span className="tabular-nums">{tech.contact}</span>
                  </p>
                  {tech.location && (
                    <p className="flex items-center gap-2 text-[#526059]">
                      <MapPin className="w-4 h-4 text-[#124B35]" aria-hidden="true" />
                      <span>{tech.location}</span>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F3F5F3] border border-[#E2E7E4] rounded-xl p-8 text-center space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#18221D]">
              Ainda não existem técnicos publicados nesta lista
            </h3>
            <p className="text-sm text-[#526059] max-w-xl mx-auto leading-relaxed">
              O TechHelp publica exclusivamente anúncios reais inseridos após
              contacto e confirmação de pagamento. Se é técnico de informática,
              seja um dos primeiros a divulgar o seu trabalho aqui por 1.000 Kz.
            </p>
            <div className="pt-2">
              <WhatsAppButton
                href={getTechnicianWhatsAppUrl()}
                label="Contactar para divulgação"
                variant="outline"
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
