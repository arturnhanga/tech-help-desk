import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { OFFICIAL_PHONE_DISPLAY } from './whatsapp';

interface LegalProps {
  mode: 'privacy' | 'terms';
}

export const Legal: React.FC<LegalProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar ao início</span>
      </Link>

      <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#18221D] tracking-tight">
          {isPrivacy ? 'Política de privacidade' : 'Termos de utilização'}
        </h1>

        {isPrivacy ? (
          <div className="space-y-4 text-sm sm:text-base text-[#526059] leading-relaxed">
            <p>
              O TechHelp funciona sem base de dados centralizada e sem registo
              de contas para utilizadores comuns. Os conteúdos técnicos são
              consultados directamente no seu navegador.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#18221D] pt-2">
              Armazenamento local (LocalStorage)
            </h2>
            <p>
              Os seus guias favoritos, histórico de consultas, avaliações locais,
              preferências de leitura e estado de acesso VIP local ficam
              guardados exclusivamente no LocalStorage do seu próprio navegador.
              Nenhum dado pessoal ou palavra-passe é enviado para servidores
              externos pelo portal.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#18221D] pt-2">
              Ligações externas e WhatsApp
            </h2>
            <p>
              Ao clicar em referências oficiais (Microsoft, Google, HP, Dell,
              Lenovo) ou nos botões de contacto WhatsApp ({OFFICIAL_PHONE_DISPLAY}
              ), será encaminhado para plataformas externas sujeitas às suas
              próprias políticas de privacidade.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm sm:text-base text-[#526059] leading-relaxed">
            <p>
              Os guias publicados no TechHelp têm carácter educativo e informativo,
              baseados em documentação oficial de fabricantes e programadores.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#18221D] pt-2">
              Responsabilidade e segurança
            </h2>
            <p>
              Leia sempre os avisos de segurança antes de executar alterações em
              discos, partições, actualizações de sistema ou equipamentos
              eléctricos. Recomenda-se efectuar cópia de segurança dos ficheiros
              pessoais antes de procedimentos avançados.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#18221D] pt-2">
              Divulgação de técnicos, parcerias e Área VIP
            </h2>
            <p>
              A divulgação de serviços técnicos (1.000 Kz), parcerias comerciais
              e o desbloqueio vitalício da Área VIP (10.000 Kz) são contratados
              e confirmados directamente com o responsável através do contacto{' '}
              {OFFICIAL_PHONE_DISPLAY}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
