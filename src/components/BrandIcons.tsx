import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

interface CapsuleIconProps extends IconProps {
  color?: string;
}

export const GachaMachineIcon: React.FC<IconProps> = ({ className, size = 200 }) => (
  <svg className={className} width={size} height={size * 1.3} viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Machine body */}
    <rect x="40" y="90" width="120" height="140" rx="8" fill="#F5A88C" stroke="#C45A3A" strokeWidth="3" />
    {/* Glass dome */}
    <path d="M50 90 Q50 30 100 25 Q150 30 150 90" fill="rgba(255,255,255,0.6)" stroke="#C45A3A" strokeWidth="3" />
    <ellipse cx="100" cy="90" rx="50" ry="4" fill="#C45A3A" />
    {/* Capsules inside dome */}
    <circle cx="75" cy="60" r="10" fill="#FFB6C1" opacity="0.9" />
    <circle cx="100" cy="50" r="10" fill="#9ACD32" opacity="0.9" />
    <circle cx="120" cy="65" r="10" fill="#4169E1" opacity="0.9" />
    <circle cx="88" cy="75" r="9" fill="#FFD700" opacity="0.9" />
    <circle cx="112" cy="78" r="8" fill="#DA70D6" opacity="0.9" />
    <circle cx="80" cy="45" r="8" fill="#40E0D0" opacity="0.9" />
    <circle cx="105" cy="70" r="9" fill="#FF8C00" opacity="0.9" />
    {/* Machine label */}
    <rect x="60" y="105" width="80" height="30" rx="6" fill="#FFF0E8" />
    <text x="100" y="125" textAnchor="middle" fill="#C45A3A" fontSize="12" fontWeight="700" fontFamily="var(--font)">GACHA</text>
    {/* Coin slot - enlarged & prominent */}
    <rect x="140" y="143" width="18" height="34" rx="9" fill="#5C4A1E" stroke="#8B7733" strokeWidth="2" />
    <rect x="144" y="148" width="10" height="24" rx="5" fill="#3D3010" />
    <line x1="149" y1="152" x2="149" y2="168" stroke="#6B5723" strokeWidth="1.5" />
    {/* Lever/handle */}
    <circle cx="155" cy="125" r="7" fill="#E87C5D" stroke="#C45A3A" strokeWidth="2" />
    <rect x="153" y="125" width="4" height="22" rx="2" fill="#C45A3A" />
    {/* Exit hole */}
    <rect x="70" y="210" width="60" height="20" rx="10" fill="#2D1B0E" opacity="0.3" />
    <rect x="75" y="212" width="50" height="16" rx="8" fill="#2D1B0E" opacity="0.2" />
    {/* Machine feet */}
    <rect x="50" y="230" width="20" height="12" rx="4" fill="#C45A3A" />
    <rect x="130" y="230" width="20" height="12" rx="4" fill="#C45A3A" />
    {/* Decorative screws */}
    <circle cx="55" cy="100" r="3" fill="#C45A3A" opacity="0.5" />
    <circle cx="145" cy="100" r="3" fill="#C45A3A" opacity="0.5" />
  </svg>
);

export const CapsuleIcon: React.FC<CapsuleIconProps> = ({ className, size = 40, color = '#E87C5D' }) => {
  const lighterColor = color + '80';
  return (
    <svg className={className} width={size} height={size * 1.3} viewBox="0 0 40 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top half */}
      <path d="M5 22 Q5 2 20 2 Q35 2 35 22" fill={color} />
      {/* Bottom half */}
      <path d="M5 22 Q5 50 20 50 Q35 50 35 22" fill={lighterColor} />
      {/* Middle line */}
      <line x1="5" y1="22" x2="35" y2="22" stroke="white" strokeWidth="2" opacity="0.6" />
      {/* Shine highlight */}
      <ellipse cx="14" cy="14" rx="4" ry="6" fill="white" opacity="0.4" transform="rotate(-15 14 14)" />
    </svg>
  );
};

export const CoinIcon: React.FC<IconProps> = ({ className, size = 60 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer edge */}
    <circle cx="30" cy="30" r="28" fill="url(#coinGrad)" stroke="#8B7733" strokeWidth="3" />
    {/* Ridge detail */}
    <circle cx="30" cy="30" r="24" fill="none" stroke="#8B7733" strokeWidth="1" strokeDasharray="3 2" />
    {/* Inner circle */}
    <circle cx="30" cy="30" r="20" fill="none" stroke="#8B7733" strokeWidth="1.5" />
    {/* Text */}
    <text x="30" y="35" textAnchor="middle" fill="#8B7733" fontSize="14" fontWeight="700">100</text>
    <defs>
      <radialGradient id="coinGrad" cx="0.35" cy="0.35">
        <stop offset="0%" stopColor="#E8D068" />
        <stop offset="50%" stopColor="#C9A849" />
        <stop offset="100%" stopColor="#8B7733" />
      </radialGradient>
    </defs>
  </svg>
);

export const SparkleIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14 9L21 12L14 15L12 22L10 15L3 12L10 9L12 2Z" fill="#FFD166" />
    <path d="M18 4L19 7L22 8L19 9L18 12L17 9L14 8L17 7L18 4Z" fill="#FFD166" opacity="0.6" />
  </svg>
);

export const LeverIcon: React.FC<IconProps> = ({ className, size = 40 }) => (
  <svg className={className} width={size} height={size * 2} viewBox="0 0 40 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Handle ball */}
    <circle cx="20" cy="12" r="10" fill="#E87C5D" stroke="#C45A3A" strokeWidth="2" />
    {/* Shaft */}
    <rect x="17" y="20" width="6" height="45" rx="3" fill="#C45A3A" />
    {/* Base */}
    <ellipse cx="20" cy="70" rx="14" ry="6" fill="#8B7733" />
  </svg>
);
