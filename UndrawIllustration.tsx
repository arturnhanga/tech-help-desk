import React from 'react';

interface UndrawIllustrationProps {
  variant:
    | 'computadores'
    | 'redes-internet'
    | 'impressoras'
    | 'telemoveis'
    | 'sistemas-operativos'
    | 'programas-aplicacoes'
    | 'empty'
    | 'not-found'
    | string;
  className?: string;
}

export const UndrawIllustration: React.FC<UndrawIllustrationProps> = ({
  variant,
  className = 'w-full h-40',
}) => {
  switch (variant) {
    case 'computadores':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="118" ry="10" fill="#DCE6E0" />
          <rect x="64" y="42" width="192" height="114" rx="8" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="74" y="52" width="172" height="90" rx="4" fill="#F3F5F3" />
          <rect x="88" y="68" width="76" height="10" rx="3" fill="#124B35" />
          <rect x="88" y="86" width="118" height="7" rx="3" fill="#B9C9C0" />
          <rect x="88" y="100" width="96" height="7" rx="3" fill="#B9C9C0" />
          <rect x="88" y="114" width="60" height="14" rx="4" fill="#124B35" fillOpacity="0.16" />
          <circle cx="212" cy="96" r="22" fill="#DCE6E0" />
          <path d="M203 96L209 102L222 89" stroke="#124B35" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M140 156H180L186 174H134L140 156Z" fill="#DCE6E0" stroke="#18221D" strokeWidth="2" />
          <rect x="122" y="172" width="76" height="5" rx="2.5" fill="#18221D" />
          <circle cx="48" cy="64" r="7" fill="#124B35" fillOpacity="0.2" />
          <circle cx="276" cy="56" r="5" fill="#124B35" />
        </svg>
      );

    case 'redes-internet':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="118" ry="10" fill="#DCE6E0" />
          <path d="M112 76C138 52 182 52 208 76" stroke="#124B35" strokeWidth="4" strokeLinecap="round" />
          <path d="M128 94C146 77 174 77 192 94" stroke="#124B35" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M144 112C153 103 167 103 176 112" stroke="#124B35" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.45" />
          <circle cx="160" cy="126" r="6" fill="#124B35" />
          <rect x="86" y="142" width="148" height="32" rx="6" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <path d="M108 142V112" stroke="#18221D" strokeWidth="3" strokeLinecap="round" />
          <path d="M212 142V112" stroke="#18221D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="108" cy="158" r="4" fill="#124B35" />
          <circle cx="124" cy="158" r="4" fill="#124B35" />
          <circle cx="140" cy="158" r="4" fill="#DCE6E0" />
          <rect x="174" y="154" width="42" height="8" rx="4" fill="#F3F5F3" stroke="#B9C9C0" strokeWidth="1.5" />
          <circle cx="56" cy="96" r="14" fill="#F3F5F3" stroke="#124B35" strokeWidth="2" />
          <circle cx="264" cy="96" r="14" fill="#F3F5F3" stroke="#124B35" strokeWidth="2" />
          <path d="M70 96H94" stroke="#B9C9C0" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M226 96H250" stroke="#B9C9C0" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );

    case 'impressoras':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="112" ry="10" fill="#DCE6E0" />
          <rect x="108" y="38" width="104" height="44" rx="4" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="122" y="50" width="54" height="6" rx="3" fill="#B9C9C0" />
          <rect x="122" y="62" width="76" height="6" rx="3" fill="#DCE6E0" />
          <rect x="70" y="76" width="180" height="72" rx="10" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="86" y="90" width="148" height="16" rx="4" fill="#F3F5F3" />
          <circle cx="216" cy="98" r="4" fill="#124B35" />
          <circle cx="202" cy="98" r="4" fill="#B9C9C0" />
          <rect x="98" y="122" width="124" height="8" rx="3" fill="#18221D" />
          <rect x="108" y="126" width="104" height="48" rx="3" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="122" y="138" width="76" height="6" rx="3" fill="#124B35" />
          <rect x="122" y="150" width="60" height="5" rx="2.5" fill="#B9C9C0" />
          <rect x="122" y="160" width="68" height="5" rx="2.5" fill="#DCE6E0" />
        </svg>
      );

    case 'telemoveis':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="96" ry="10" fill="#DCE6E0" />
          <rect x="118" y="28" width="84" height="146" rx="14" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="126" y="42" width="68" height="114" rx="6" fill="#F3F5F3" />
          <rect x="148" y="34" width="24" height="3.5" rx="1.75" fill="#B9C9C0" />
          <rect x="136" y="56" width="48" height="28" rx="6" fill="#124B35" />
          <path d="M154 70L159 75L168 65" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="136" y="94" width="48" height="10" rx="3" fill="#DCE6E0" />
          <rect x="136" y="110" width="36" height="8" rx="3" fill="#B9C9C0" />
          <rect x="136" y="128" width="48" height="18" rx="4" fill="#FFFFFF" stroke="#DCE6E0" strokeWidth="1.5" />
          <circle cx="160" cy="165" r="4" fill="#B9C9C0" />
          <circle cx="80" cy="82" r="16" fill="#F3F5F3" stroke="#124B35" strokeWidth="2" />
          <path d="M76 82H84M80 78V86" stroke="#124B35" strokeWidth="2" strokeLinecap="round" />
          <rect x="224" y="102" width="32" height="44" rx="6" fill="#FFFFFF" stroke="#124B35" strokeWidth="2" />
          <rect x="234" y="96" width="12" height="6" rx="2" fill="#124B35" />
          <rect x="230" y="116" width="20" height="22" rx="3" fill="#DCE6E0" />
        </svg>
      );

    case 'sistemas-operativos':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="118" ry="10" fill="#DCE6E0" />
          <rect x="64" y="42" width="192" height="122" rx="8" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="64" y="42" width="192" height="24" rx="8" fill="#F3F5F3" />
          <path d="M64 66H256" stroke="#18221D" strokeWidth="2" />
          <circle cx="80" cy="54" r="3.5" fill="#124B35" />
          <circle cx="92" cy="54" r="3.5" fill="#B9C9C0" />
          <circle cx="104" cy="54" r="3.5" fill="#B9C9C0" />
          <rect x="82" y="82" width="54" height="64" rx="5" fill="#F3F5F3" />
          <rect x="92" y="94" width="34" height="7" rx="3" fill="#124B35" />
          <rect x="92" y="108" width="28" height="6" rx="3" fill="#B9C9C0" />
          <rect x="92" y="120" width="32" height="6" rx="3" fill="#B9C9C0" />
          <rect x="150" y="82" width="88" height="36" rx="6" fill="#E8F0EC" stroke="#124B35" strokeWidth="1.5" />
          <rect x="162" y="95" width="44" height="7" rx="3" fill="#124B35" />
          <rect x="150" y="128" width="88" height="18" rx="4" fill="#F3F5F3" />
          <rect x="158" y="134" width="52" height="6" rx="3" fill="#124B35" />
        </svg>
      );

    case 'programas-aplicacoes':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="176" rx="116" ry="10" fill="#DCE6E0" />
          <rect x="74" y="40" width="80" height="58" rx="8" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="86" y="54" width="24" height="24" rx="6" fill="#124B35" />
          <rect x="118" y="56" width="26" height="6" rx="3" fill="#18221D" />
          <rect x="118" y="68" width="20" height="5" rx="2.5" fill="#B9C9C0" />
          <rect x="166" y="40" width="80" height="58" rx="8" fill="#F3F5F3" stroke="#18221D" strokeWidth="2.5" />
          <circle cx="190" cy="69" r="12" fill="#DCE6E0" stroke="#124B35" strokeWidth="2" />
          <rect x="210" y="60" width="26" height="6" rx="3" fill="#18221D" />
          <rect x="210" y="72" width="20" height="5" rx="2.5" fill="#B9C9C0" />
          <rect x="74" y="110" width="172" height="54" rx="8" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <rect x="90" y="126" width="96" height="8" rx="4" fill="#124B35" />
          <rect x="90" y="142" width="136" height="6" rx="3" fill="#DCE6E0" />
          <rect x="206" y="124" width="26" height="26" rx="6" fill="#E8F0EC" />
          <path d="M214 137L218 141L225 133" stroke="#124B35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="160" cy="174" rx="108" ry="10" fill="#DCE6E0" />
          <circle cx="152" cy="96" r="46" fill="#FFFFFF" stroke="#18221D" strokeWidth="2.5" />
          <circle cx="152" cy="96" r="32" fill="#F3F5F3" />
          <path d="M186 130L216 160" stroke="#124B35" strokeWidth="8" strokeLinecap="round" />
          <path d="M140 96H164" stroke="#124B35" strokeWidth="3" strokeLinecap="round" />
          <circle cx="152" cy="84" r="3" fill="#124B35" />
        </svg>
      );
  }
};
