import React from 'react';

interface ZetaPsycLogoProps {
  size?: number;
  variant?: 'dark' | 'light' | 'badge';
  className?: string;
}

/**
 * Custom architectural Z + Psi (Ψ) monogram emblem for ZetaPsyc.
 * Interweaves the geometric Zeta angular stroke with the classical Greek Psi
 * central axis and sweeping cradle, symbolizing psychological inquiry and clarity.
 */
export const ZetaPsycLogo: React.FC<ZetaPsycLogoProps> = ({
  size = 32,
  variant = 'badge',
  className = '',
}) => {
  if (variant === 'badge') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="10" fill="#184E43" />
        {/* Outer fine silver compass ring accent */}
        <rect
          x="3.5"
          y="3.5"
          width="41"
          height="41"
          rx="7.5"
          stroke="#C2D0CC"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {/* Classical Psi central stem & subtle bowl cradle */}
        <path
          d="M24 9V39"
          stroke="#C9D8D4"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M11 19C11 26.2 16.4 29.8 24 29.8C31.6 29.8 37 26.2 37 19"
          stroke="#C9D8D4"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Crisp Zeta Z monogram interwoven prominently */}
        <path
          d="M13.5 14.5H34.5L14.5 34H34.5"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle terminal dot on Psi crown for balance */}
        <circle cx="24" cy="9" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }

  const primaryStroke = variant === 'light' ? '#FFFFFF' : '#184E43';
  const psiStroke = variant === 'light' ? '#C9D8D4' : '#5E726D';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 7V41"
        stroke={psiStroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 18C9.5 26.8 15.8 31 24 31C32.2 31 38.5 26.8 38.5 18"
        stroke={psiStroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12.5 13.5H35.5L13.5 35H35.5"
        stroke={primaryStroke}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="7" r="1.7" fill={primaryStroke} />
    </svg>
  );
};
