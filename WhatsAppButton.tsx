import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  href: string;
  label: string;
  variant?: 'primary' | 'outline';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  href,
  label,
  variant = 'primary',
  className = '',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0';
  const variantStyles =
    variant === 'primary'
      ? 'bg-[#124B35] text-white hover:bg-[#0D3A29]'
      : 'bg-white text-[#124B35] border border-[#124B35] hover:bg-[#F3F5F3]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
};
