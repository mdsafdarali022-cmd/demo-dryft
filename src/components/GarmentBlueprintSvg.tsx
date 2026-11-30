import React from 'react';
import { Product } from '../types';

interface GarmentBlueprintSvgProps {
  type: Product['flatPatternType'];
  accentColor?: string;
}

export const GarmentBlueprintSvg: React.FC<GarmentBlueprintSvgProps> = ({
  type,
  accentColor = '#1D4ED8',
}) => {
  if (type === 'wide-denim' || type === 'carpenter-denim') {
    const isCarpenter = type === 'carpenter-denim';
    return (
      <svg
        viewBox="0 0 360 400"
        className="w-full h-full max-h-[380px] select-none"
        role="img"
        aria-label="Technical flat diagram of wide-leg baggy denim silhouette"
      >
        <rect width="360" height="400" fill="#F2F2EE" />
        {/* Subtle technical grid */}
        <g stroke="#E2E2DC" strokeWidth="1">
          <line x1="60" y1="0" x2="60" y2="400" />
          <line x1="180" y1="0" x2="180" y2="400" />
          <line x1="300" y1="0" x2="300" y2="400" />
          <line x1="0" y1="80" x2="360" y2="80" />
          <line x1="0" y1="200" x2="360" y2="200" />
          <line x1="0" y1="340" x2="360" y2="340" />
        </g>

        {/* Baggy Denim Flat Outline */}
        <path
          d="M108 44 L252 44 L274 150 L282 346 L208 346 L186 176 L174 176 L152 346 L78 346 L86 150 Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Waistband & Fly */}
        <line x1="104" y1="62" x2="256" y2="62" stroke="#111111" strokeWidth="1.5" />
        <line x1="180" y1="44" x2="180" y2="128" stroke="#111111" strokeWidth="1.4" />
        <path d="M180 62 L180 120 Q180 128 171 128" fill="none" stroke="#111111" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* Front Scoop Pockets */}
        <path d="M107 62 Q125 94 146 62" fill="none" stroke="#111111" strokeWidth="1.3" />
        <path d="M253 62 Q235 94 214 62" fill="none" stroke="#111111" strokeWidth="1.3" />

        {/* Carpenter Knee Panels & Utility Pocket */}
        {isCarpenter && (
          <g stroke={accentColor} strokeWidth="1.4" fill="none">
            <rect x="92" y="168" width="66" height="106" strokeDasharray="4 2" />
            <rect x="202" y="168" width="66" height="106" strokeDasharray="4 2" />
            <path d="M264 148 L278 156 L276 202 L261 198 Z" fill="#F7F7F5" stroke={accentColor} />
          </g>
        )}

        {/* Dimension Callout Lines */}
        <g stroke={accentColor} strokeWidth="1.2">
          {/* Waist Width */}
          <line x1="108" y1="26" x2="252" y2="26" />
          <line x1="108" y1="20" x2="108" y2="32" />
          <line x1="252" y1="20" x2="252" y2="32" />
          {/* Hem Leg Opening */}
          <line x1="78" y1="368" x2="152" y2="368" />
          <line x1="78" y1="362" x2="78" y2="374" />
          <line x1="152" y1="362" x2="152" y2="374" />
          {/* Outseam */}
          <line x1="312" y1="44" x2="312" y2="346" />
          <line x1="306" y1="44" x2="318" y2="44" />
          <line x1="306" y1="346" x2="318" y2="346" />
        </g>

        <g fill="#111111" fontSize="11" fontFamily="JetBrains Mono, monospace">
          <text x="180" y="19" textAnchor="middle">
            Relaxed Waist · True Fit
          </text>
          <text x="115" y="387" textAnchor="middle" fill={accentColor}>
            22&quot; Wide Hem
          </text>
          <text x="322" y="198" transform="rotate(90 322 198)" textAnchor="middle">
            42.5&quot; Outseam Stack
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 400"
      className="w-full h-full max-h-[380px] select-none"
      role="img"
      aria-label="Technical flat diagram of drop-shoulder boxy oversized tee"
    >
      <rect width="360" height="400" fill="#F2F2EE" />
      <g stroke="#E2E2DC" strokeWidth="1">
        <line x1="60" y1="0" x2="60" y2="400" />
        <line x1="180" y1="0" x2="180" y2="400" />
        <line x1="300" y1="0" x2="300" y2="400" />
        <line x1="0" y1="100" x2="360" y2="100" />
        <line x1="0" y1="220" x2="360" y2="220" />
        <line x1="0" y1="340" x2="360" y2="340" />
      </g>

      {/* Oversized Boxy Tee Flat */}
      <path
        d="M142 56 Q180 82 218 56 L278 76 L318 164 L274 186 L256 144 L256 322 L104 322 L104 144 L86 186 L42 164 L82 76 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Thick 1.2" Ribbed Neck */}
      <path d="M138 59 Q180 94 222 59" fill="none" stroke="#111111" strokeWidth="2.5" />
      {/* Dropped Shoulder Seams */}
      <line x1="82" y1="76" x2="104" y2="144" stroke="#111111" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="278" y1="76" x2="256" y2="144" stroke="#111111" strokeWidth="1.3" strokeDasharray="3 3" />
      {/* Twin-needle hem */}
      <line x1="104" y1="312" x2="256" y2="312" stroke="#111111" strokeWidth="1" strokeDasharray="2 2" />

      {type === 'combo-set' && (
        <rect
          x="148"
          y="148"
          width="64"
          height="64"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />
      )}

      {/* Dimension Lines */}
      <g stroke={accentColor} strokeWidth="1.2">
        {/* Drop Shoulder Span */}
        <line x1="82" y1="36" x2="278" y2="36" />
        <line x1="82" y1="30" x2="82" y2="42" />
        <line x1="278" y1="30" x2="278" y2="42" />
        {/* Boxy Chest */}
        <line x1="104" y1="348" x2="256" y2="348" />
        <line x1="104" y1="342" x2="104" y2="354" />
        <line x1="256" y1="342" x2="256" y2="354" />
      </g>

      <g fill="#111111" fontSize="11" fontFamily="JetBrains Mono, monospace">
        <text x="180" y="25" textAnchor="middle">
          Extended Drop-Shoulder Cut
        </text>
        <text x="180" y="368" textAnchor="middle" fill={accentColor}>
          240 GSM Boxy Chest · +3&quot; Ease
        </text>
      </g>
    </svg>
  );
};
