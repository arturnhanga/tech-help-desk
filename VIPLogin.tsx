import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { getVipAccess, verifyAndUnlockVip } from './storage';
import { getVipUnlockWhatsAppUrl } from './whatsapp';

export const VIPLogin: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (getVipAccess()) {
      navigate('/vip', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Introduza o nome de utilizador e a palavra-passe.');
      return;
    }

    setIsSubmitting(true);
    try {
      const valid = await verifyAndUnlockVip(username, password);
      if (valid) {
        navigate('/vip', { replace: true });
      } else {
        setError(
          'Credenciais incorrectas. Verifique os dados de acesso VIP ou solicite o desbloqueio pelo WhatsApp.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-[480px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
      <Link
        to="/vip"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#124B35] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Voltar à página VIP</span>
      </Link>

      <div className="bg-white border border-[#E2E7E4] rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-lg bg-[#F3F5F3] text-[#124B35] inline-flex items-center justify-center">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#18221D]">
            Acesso exclusivo VIP
          </h1>
          <p className="text-sm text-[#526059] leading-relaxed">
            Esta página destina-se apenas a utilizadores com acesso VIP
            autorizado. Os guias públicos do TechHelp não requerem autenticação.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#F3F5F3] border border-[#18221D]/25 text-sm text-[#18221D]"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="vip-username"
              className="block text-sm font-medium text-[#18221D] mb-1.5"
            >
              Nome de utilizador
            </label>
            <input
              id="vip-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Introduza o seu utilizador"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DDD8] bg-white text-sm text-[#18221D] placeholder:text-[#6B7A72] focus:border-[#124B35] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="vip-password"
              className="block text-sm font-medium text-[#18221D] mb-1.5"
            >
              Palavra-passe
            </label>
            <div className="relative">
              <input
                id="vip-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Introduza a palavra-passe"
                className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-[#D4DDD8] bg-white text-sm text-[#18221D] placeholder:text-[#6B7A72] focus:border-[#124B35] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? 'Ocultar palavra-passe'
                    : 'Mostrar palavra-passe'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#526059] hover:text-[#18221D]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-lg bg-[#124B35] text-white text-sm font-semibold hover:bg-[#0D3A29] transition-colors disabled:opacity-60"
          >
            {isSubmitting ? 'A validar acesso...' : 'Entrar na Área VIP'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#E2E7E4] space-y-2 text-xs text-[#526059] leading-relaxed">
          <p>
            Ainda não tem acesso VIP?{' '}
            <a
              href={getVipUnlockWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#124B35] hover:underline"
            >
              Solicitar desbloqueio por 10.000 Kz no WhatsApp
            </a>
            .
          </p>
          <p>
            Informação técnica: A autorização fica guardada localmente neste
            navegador apenas para conveniência de acesso sem servidor. Numa
            versão comercial entre dispositivos, o acesso requer validação
            externa no servidor.
          </p>
        </div>
      </div>
    </div>
  );
};
