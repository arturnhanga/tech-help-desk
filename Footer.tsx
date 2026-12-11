import React from 'react';
import { Link } from 'react-router-dom';
import { OFFICIAL_PHONE_DISPLAY, getGeneralSupportWhatsAppUrl } from './whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F3F5F3] border-t border-[#E2E7E4] mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#E2E7E4]">
          <div className="md:col-span-1 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#18221D] font-display font-bold text-base tracking-tight"
            >
              <span
                className="w-6 h-6 rounded bg-[#124B35] text-white inline-flex items-center justify-center"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
                  <path
                    d="M12 3L4 7V12C4 16.8 7.4 21.1 12 22C16.6 21.1 20 16.8 20 12V7L12 3Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12.2L11 14.2L15.2 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>TECHHELP</span>
            </Link>
            <p className="text-sm text-[#526059] leading-relaxed">
              Centro de ajuda técnica e autoajuda com explicações simples,
              procedimentos passo a passo e referências oficiais.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#18221D] mb-3">
              Plataforma
            </h2>
            <ul className="space-y-2 text-sm text-[#526059]">
              <li>
                <Link to="/" className="hover:text-[#124B35] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/categorias" className="hover:text-[#124B35] transition-colors">
                  Categorias
                </Link>
              </li>
              <li>
                <Link to="/pesquisa" className="hover:text-[#124B35] transition-colors">
                  Pesquisa
                </Link>
              </li>
              <li>
                <Link to="/favoritos" className="hover:text-[#124B35] transition-colors">
                  Favoritos e Histórico
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#18221D] mb-3">
              Serviços e Área VIP
            </h2>
            <ul className="space-y-2 text-sm text-[#526059]">
              <li>
                <Link to="/tecnicos" className="hover:text-[#124B35] transition-colors">
                  Técnicos
                </Link>
              </li>
              <li>
                <Link to="/parcerias" className="hover:text-[#124B35] transition-colors">
                  Parcerias
                </Link>
              </li>
              <li>
                <Link to="/vip" className="hover:text-[#124B35] transition-colors">
                  VIP
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-[#124B35] transition-colors">
                  Sobre
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#18221D] mb-3">
              Contacto e Legal
            </h2>
            <ul className="space-y-2 text-sm text-[#526059]">
              <li>
                <a
                  href={getGeneralSupportWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#124B35] transition-colors font-medium text-[#124B35]"
                >
                  Contacto: {OFFICIAL_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <Link to="/privacidade" className="hover:text-[#124B35] transition-colors">
                  Política de privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos" className="hover:text-[#124B35] transition-colors">
                  Termos de utilização
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#526059]">
          <p>
            © {new Date().getFullYear()} TECHHELP — Centro de Ajuda Técnica. Todos os direitos reservados.
          </p>
          <p>
            Conteúdos baseados em documentação oficial de fabricantes e desenvolvedores.
          </p>
        </div>
      </div>
    </footer>
  );
};
