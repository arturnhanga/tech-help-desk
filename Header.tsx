import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Início', end: true },
  { to: '/categorias', label: 'Categorias' },
  { to: '/tecnicos', label: 'Técnicos' },
  { to: '/parcerias', label: 'Parcerias' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/pesquisa', label: 'Pesquisa' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isVipRoute = location.pathname.startsWith('/vip');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E7E4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Logótipo e nome TECHHELP */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-[#18221D] font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <span
            className="w-7 h-7 rounded-md bg-[#124B35] text-white inline-flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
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

        {/* Zona 2: Links principais em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#124B35] border-[#124B35]'
                    : 'text-[#526059] border-transparent hover:text-[#124B35] hover:border-[#124B35]/30'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zona 3: Acção principal (VIP) + Menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/vip"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
              isVipRoute
                ? 'bg-[#0D3A29] text-white'
                : 'bg-[#124B35] text-white hover:bg-[#0D3A29]'
            }`}
          >
            VIP
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E7E4] text-[#18221D] hover:bg-[#F3F5F3] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E7E4] bg-white">
          <nav
            aria-label="Menu móvel"
            className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F3F5F3] text-[#124B35] font-semibold'
                      : 'text-[#18221D] hover:bg-[#F3F5F3]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/favoritos"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F3F5F3] text-[#124B35] font-semibold'
                    : 'text-[#18221D] hover:bg-[#F3F5F3]'
                }`
              }
            >
              Favoritos e Histórico
            </NavLink>
            <div className="pt-2 mt-2 border-t border-[#E2E7E4]">
              <Link
                to="/vip"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#124B35] text-white hover:bg-[#0D3A29] transition-colors"
              >
                Área VIP
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
