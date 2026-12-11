export const OFFICIAL_WHATSAPP_NUMBER = '244955900221';
export const OFFICIAL_PHONE_DISPLAY = '+244 955 900 221';

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function getTechnicianWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Olá, sou técnico de informática e gostaria de divulgar os meus serviços no TechHelp por 1.000 Kz.'
  );
}

export function getPartnershipWhatsAppUrl(customProposal?: {
  type?: string;
  organization?: string;
  details?: string;
}): string {
  if (customProposal && (customProposal.organization || customProposal.details)) {
    const parts = [
      'Olá, gostaria de apresentar uma proposta ao TechHelp.',
      customProposal.type ? `Tipo: ${customProposal.type}` : '',
      customProposal.organization ? `Empresa/Entidade: ${customProposal.organization}` : '',
      customProposal.details ? `Detalhes: ${customProposal.details}` : '',
    ].filter(Boolean);
    return buildWhatsAppUrl(parts.join('\n'));
  }
  return buildWhatsAppUrl(
    'Olá, gostaria de apresentar uma proposta de parceria ou sugestão para o TechHelp.'
  );
}

export function getVipUnlockWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Olá, gostaria de obter acesso vitalício ao TechHelp VIP. Pretendo saber como efectuar o pagamento de 10.000 Kz.'
  );
}

export function getGeneralSupportWhatsAppUrl(problemTitle?: string): string {
  if (problemTitle) {
    return buildWhatsAppUrl(
      `Olá, consultei o guia "${problemTitle}" no TechHelp e gostaria de obter orientação adicional.`
    );
  }
  return buildWhatsAppUrl(
    'Olá, visitei o TechHelp e gostaria de falar com o suporte técnico.'
  );
}
