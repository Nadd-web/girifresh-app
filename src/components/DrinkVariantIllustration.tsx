import React from 'react';
import { ProductSize } from '../types';

interface DrinkVariantIllustrationProps {
  size: ProductSize;
  variantType?: 'Classic' | 'Sparkling' | 'Special';
  className?: string;
}

export const DrinkVariantIllustration: React.FC<DrinkVariantIllustrationProps> = ({
  size,
  variantType = 'Classic',
  className = 'w-14 h-16',
}) => {
  const isSparkling = variantType === 'Sparkling';

  // Colors matching the reference image:
  // Classic: Coral-pink pamelo (#F26D5B / #FA8A7A)
  // Sparkling: Golden-citrus pamelo (#FBBF24 / #F59E0B) with fizzy bubbles
  const liquidTop = isSparkling ? '#FDE047' : '#FCA5A5';
  const liquidBottom = isSparkling ? '#F59E0B' : '#F26D5B';
  const pulpColor = isSparkling ? '#F26D5B' : '#DC2626';
  const greenBrand = '#1E6B38';
  const greenLeaf = '#4D9E3F';

  if (size === '350ml Botol') {
    return (
      <svg
        viewBox="0 0 80 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="350ml Botol GiriFresh"
      >
        {/* Dark Green Screw Cap */}
        <rect x="28" y="6" width="24" height="10" rx="3" fill={greenBrand} />
        <line x1="32" y1="7" x2="32" y2="15" stroke="#16522A" strokeWidth="1.5" />
        <line x1="37" y1="7" x2="37" y2="15" stroke="#16522A" strokeWidth="1.5" />
        <line x1="43" y1="7" x2="43" y2="15" stroke="#16522A" strokeWidth="1.5" />
        <line x1="48" y1="7" x2="48" y2="15" stroke="#16522A" strokeWidth="1.5" />

        {/* Bottle Neck & Shoulders */}
        <path
          d="M30 16 L50 16 L52 22 C58 25 62 30 62 37 L62 95 C62 100 58 103 53 103 L27 103 C22 103 18 100 18 95 L18 37 C18 30 22 25 28 22 Z"
          fill="#FFFFFF"
          fillOpacity="0.85"
          stroke="#D6D3CD"
          strokeWidth="1.5"
        />

        {/* Drink Liquid Inside Bottle */}
        <path
          d="M20 35 C20 29 24 26 29 24 L51 24 C56 26 60 29 60 35 L60 94 C60 98 57 101 52 101 L28 101 C23 101 20 98 20 94 Z"
          fill={`url(#bottleGrad-${variantType})`}
        />

        {/* Pamelo Pulp Bits */}
        <circle cx="28" cy="34" r="2.2" fill={pulpColor} opacity="0.45" />
        <circle cx="51" cy="37" r="2.8" fill={pulpColor} opacity="0.4" />
        <circle cx="32" cy="94" r="2.5" fill={pulpColor} opacity="0.55" />
        <circle cx="48" cy="95" r="2" fill={pulpColor} opacity="0.5" />
        {isSparkling && (
          <>
            <circle cx="40" cy="31" r="1.5" fill="#FFFBEB" opacity="0.85" />
            <circle cx="35" cy="36" r="1.2" fill="#FFFBEB" opacity="0.8" />
          </>
        )}

        {/* Warm Cream Wrap-Around Label */}
        <rect
          x="19.5"
          y="40"
          width="41"
          height="49"
          rx="2"
          fill="#FBF9F5"
          stroke="#E7E2D8"
          strokeWidth="0.75"
        />

        {/* Leaf & Pomelo Accent on Bottom of Label */}
        <path d="M20 84 Q28 77 35 89 L20 89 Z" fill={greenLeaf} opacity="0.85" />
        <path d="M60 83 Q51 77 45 89 L60 89 Z" fill="#F26D5B" opacity="0.9" />

        {/* Mini GiriFresh "G" Pomelo Emblem */}
        <path
          d="M44 49 C40 46 34 48 33 53 C32 58 36 62 41 62 C44 62 46 60 46 57 L41 57"
          stroke={greenLeaf}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M41 46 Q44 42 46 45 Q43 48 41 46 Z" fill={greenLeaf} />
        <circle cx="39" cy="55" r="3" fill="#F26D5B" opacity="0.9" />

        {/* Label Text */}
        <text
          x="40"
          y="71"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="800"
          fill={greenBrand}
          fontFamily="sans-serif"
        >
          GiriFresh
        </text>
        <text
          x="40"
          y="78"
          textAnchor="middle"
          fontSize="4.8"
          fontWeight="700"
          fill="#57534E"
          fontFamily="sans-serif"
        >
          {variantType}
        </text>
        <text
          x="40"
          y="86"
          textAnchor="middle"
          fontSize="4.2"
          fontWeight="700"
          fill={greenBrand}
          fontFamily="sans-serif"
        >
          350 ml
        </text>

        {/* Glass Highlight */}
        <rect x="23" y="29" width="3" height="66" rx="1.5" fill="#FFFFFF" opacity="0.35" />

        <defs>
          <linearGradient
            id={`bottleGrad-${variantType}`}
            x1="40"
            y1="24"
            x2="40"
            y2="101"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={liquidTop} />
            <stop offset="1" stopColor={liquidBottom} />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (size === '500ml Cup') {
    return (
      <svg
        viewBox="0 0 80 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="500ml Cup Dome Lid GiriFresh"
      >
        {/* Dome Lid */}
        <path
          d="M17 34 C17 16 27 8 40 8 C53 8 63 16 63 34 Z"
          fill="#FFFFFF"
          fillOpacity="0.65"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {/* Straw Hole */}
        <ellipse cx="40" cy="11" rx="4" ry="1.8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        {/* Lid Rim */}
        <rect
          x="14"
          y="32"
          width="52"
          height="5"
          rx="2.5"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />

        {/* Tall Clear Cup Body */}
        <path
          d="M18 37 L62 37 L55 101 C54.5 103 53 104 51 104 L29 104 C27 104 25.5 103 25 101 Z"
          fill={`url(#cup500Grad-${variantType})`}
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {/* Ice Cubes at Top */}
        <rect
          x="24"
          y="40"
          width="11"
          height="10"
          rx="2"
          transform="rotate(-12 24 40)"
          fill="#FFFFFF"
          fillOpacity="0.55"
        />
        <rect
          x="42"
          y="39"
          width="12"
          height="10"
          rx="2"
          transform="rotate(10 42 39)"
          fill="#FFFFFF"
          fillOpacity="0.55"
        />
        <rect
          x="33"
          y="44"
          width="10"
          height="9"
          rx="2"
          transform="rotate(5 33 44)"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />

        {/* Pamelo Slices Inside */}
        <path d="M23 58 A9 9 0 0 1 35 66 L23 66 Z" fill={pulpColor} opacity="0.7" />
        <path d="M56 83 A9 9 0 0 1 44 91 L56 91 Z" fill={pulpColor} opacity="0.7" />
        {isSparkling && (
          <>
            <circle cx="30" cy="78" r="1.5" fill="#FFFBEB" opacity="0.85" />
            <circle cx="50" cy="68" r="1.8" fill="#FFFBEB" opacity="0.85" />
            <circle cx="43" cy="84" r="1.3" fill="#FFFBEB" opacity="0.85" />
          </>
        )}

        {/* GiriFresh Emblem on Cup */}
        <circle cx="40" cy="70" r="12" fill="#FBF9F5" fillOpacity="0.88" />
        <path
          d="M44 65 C40 62 35 64 34 69 C33 73 37 77 41 77 C44 77 45 75 45 72 L41 72"
          stroke={greenLeaf}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M41 62 Q44 58 46 61 Q43 64 41 62 Z" fill={greenLeaf} />
        <circle cx="39" cy="70.5" r="2.8" fill="#F26D5B" />

        {/* Cup Specular Highlight */}
        <path d="M22 42 L26 98" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />

        <defs>
          <linearGradient
            id={`cup500Grad-${variantType}`}
            x1="40"
            y1="37"
            x2="40"
            y2="104"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={liquidTop} />
            <stop offset="1" stopColor={liquidBottom} />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Default: 350ml Cup (Clear Iced Cup with Flat Rim Lid)
  return (
    <svg
      viewBox="0 0 80 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="350ml Cup Flat Lid GiriFresh"
    >
      {/* Flat Clear Lid */}
      <rect
        x="15"
        y="36"
        width="50"
        height="6"
        rx="3"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="1.4"
      />
      <rect x="22" y="33" width="36" height="3" rx="1.5" fill="#E2E8F0" />

      {/* Compact Clear Cup Body */}
      <path
        d="M19 42 L61 42 L55 98 C54.5 100 53 101 51 101 L29 101 C27 101 25.5 100 25 98 Z"
        fill={`url(#cup350Grad-${variantType})`}
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />

      {/* Ice Cubes */}
      <rect
        x="24"
        y="45"
        width="10"
        height="9"
        rx="2"
        transform="rotate(-10 24 45)"
        fill="#FFFFFF"
        fillOpacity="0.55"
      />
      <rect
        x="43"
        y="44"
        width="11"
        height="9"
        rx="2"
        transform="rotate(12 43 44)"
        fill="#FFFFFF"
        fillOpacity="0.55"
      />

      {/* Pamelo Pulp Slices */}
      <path d="M25 82 A8 8 0 0 1 36 89 L25 89 Z" fill={pulpColor} opacity="0.7" />
      <circle cx="51" cy="87" r="2.4" fill={pulpColor} opacity="0.6" />
      {isSparkling && (
        <>
          <circle cx="31" cy="60" r="1.4" fill="#FFFBEB" opacity="0.85" />
          <circle cx="50" cy="62" r="1.6" fill="#FFFBEB" opacity="0.85" />
        </>
      )}

      {/* GiriFresh Emblem on Cup */}
      <circle cx="40" cy="70" r="11.5" fill="#FBF9F5" fillOpacity="0.9" />
      <path
        d="M44 65 C40 62 35 64 34 69 C33 73 37 77 41 77 C44 77 45 75 45 72 L41 72"
        stroke={greenLeaf}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M41 62 Q44 58 46 61 Q43 64 41 62 Z" fill={greenLeaf} />
      <circle cx="39" cy="70.5" r="2.7" fill="#F26D5B" />

      {/* Cup Specular Highlight */}
      <path d="M23 47 L26 95" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />

      <defs>
        <linearGradient
          id={`cup350Grad-${variantType}`}
          x1="40"
          y1="42"
          x2="40"
          y2="101"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={liquidTop} />
          <stop offset="1" stopColor={liquidBottom} />
        </linearGradient>
      </defs>
    </svg>
  );
};
