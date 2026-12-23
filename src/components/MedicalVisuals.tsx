import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

const RESPONSIVE_IMAGE = /\/([a-z0-9_]+_\d{13})(?:-[\w-]{8})?\.webp$/;

/**
 * Photos in src/assets/images have an 800px copy in public/images/800 for phones,
 * found by file name because some photo URLs carry a build hash and some do not.
 */
export function getResponsiveImageProps(src: string): { srcSet?: string; sizes?: string } {
  const name = src.match(RESPONSIVE_IMAGE)?.[1];
  if (!name) return {};
  return {
    srcSet: `/images/800/${name}.webp 800w, ${src} 1376w`,
    sizes: '(max-width: 767px) 65vw, 100vw',
  };
}

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  objectPosition?: string;
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
  objectPosition = 'center center',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F7F0] via-[#F2FBF7] to-[#D6EFE4] text-[#09254A] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-xl bg-white/90 text-[#008477] flex items-center justify-center shadow-sm mb-2">
          <Stethoscope className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-[#405463] max-w-[200px] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      {...getResponsiveImageProps(src)}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
};

export const PackageIllustration: React.FC<{
  type: 'cardiac' | 'diabetes' | 'fullbody';
  alt: string;
  className?: string;
}> = ({ type, alt, className = '' }) => {
  if (type === 'cardiac') {
    return (
      <svg
        viewBox="0 0 400 240"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label={alt}
      >
        <defs>
          <linearGradient id="cardiacBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFF7F5" />
            <stop offset="55%" stopColor="#E4F0EE" />
            <stop offset="100%" stopColor="#F6FAF9" />
          </linearGradient>
          <radialGradient id="heartGlow" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FF6B5B" />
            <stop offset="52%" stopColor="#E12525" />
            <stop offset="100%" stopColor="#991118" />
          </radialGradient>
          <filter id="softDrop" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#09254A" floodOpacity="0.16" />
          </filter>
        </defs>
        <rect width="400" height="240" fill="url(#cardiacBg)" />
        {/* Soft clinical tabletop light */}
        <ellipse cx="220" cy="196" rx="130" ry="26" fill="#09254A" opacity="0.06" />
        {/* Metallic stethoscope curve wrapping around */}
        <path
          d="M52 192 C78 148, 128 122, 168 158 C206 192, 266 196, 308 162 C338 138, 344 92, 316 74"
          fill="none"
          stroke="#2A4054"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M52 192 C78 148, 128 122, 168 158 C206 192, 266 196, 308 162 C338 138, 344 92, 316 74"
          fill="none"
          stroke="#5C768D"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Chestpiece diaphragm */}
        <circle cx="96" cy="148" r="23" fill="#CBD7DF" stroke="#6F8699" strokeWidth="3" filter="url(#softDrop)" />
        <circle cx="96" cy="148" r="15" fill="#F4F8FA" stroke="#9BB0BF" strokeWidth="1.5" />
        <circle cx="96" cy="148" r="5" fill="#008477" />
        {/* Dimensional crimson heart */}
        <g filter="url(#softDrop)">
          <path
            d="M214 176 C214 176 144 134 144 86 C144 61 163 44 186 44 C200 44 210 52 214 63 C218 52 228 44 242 44 C265 44 284 61 284 86 C284 134 214 176 214 176 Z"
            fill="url(#heartGlow)"
          />
          <path
            d="M168 74 C172 62 183 56 194 58"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
        {/* Subtle ECG pulse line */}
        <path
          d="M174 106 L195 106 L204 86 L215 124 L225 97 L234 106 L256 106"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </svg>
    );
  }

  if (type === 'diabetes') {
    return (
      <svg
        viewBox="0 0 400 240"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label={alt}
      >
        <defs>
          <linearGradient id="diabBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3F8F8" />
            <stop offset="100%" stopColor="#E1EEEB" />
          </linearGradient>
          <linearGradient id="meterBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D9E6EA" />
          </linearGradient>
          <filter id="meterShadow" x="-20%" y="-20%" width="150%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#09254A" floodOpacity="0.16" />
          </filter>
        </defs>
        <rect width="400" height="240" fill="url(#diabBg)" />
        {/* Soft background bokeh */}
        <circle cx="80" cy="56" r="46" fill="#FFFFFF" opacity="0.55" />
        <circle cx="340" cy="186" r="54" fill="#CBE7DC" opacity="0.45" />
        {/* Lancing pen angled left */}
        <g transform="translate(86, 126) rotate(-22)" filter="url(#meterShadow)">
          <rect x="0" y="0" width="132" height="22" rx="11" fill="#F8FBFC" stroke="#C4D4DC" strokeWidth="1.5" />
          <rect x="88" y="2" width="38" height="18" rx="9" fill="#008477" />
          <rect x="24" y="6" width="36" height="10" rx="5" fill="#E3F0EC" />
        </g>
        {/* Modern digital glucometer */}
        <g transform="translate(216, 40) rotate(12)" filter="url(#meterShadow)">
          <rect x="0" y="0" width="106" height="156" rx="28" fill="url(#meterBody)" stroke="#C3D4DC" strokeWidth="2" />
          {/* LCD screen */}
          <rect x="16" y="20" width="74" height="62" rx="12" fill="#173A54" />
          <rect x="20" y="24" width="66" height="54" rx="9" fill="#E5F4F0" />
          <text
            x="53"
            y="59"
            textAnchor="middle"
            fill="#09254A"
            fontFamily="Manrope, sans-serif"
            fontWeight="800"
            fontSize="24"
          >
            96
          </text>
          <text
            x="53"
            y="72"
            textAnchor="middle"
            fill="#008477"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="8.5"
          >
            mg/dL
          </text>
          {/* Control buttons */}
          <circle cx="53" cy="112" r="14" fill="#009747" />
          <circle cx="53" cy="112" r="5" fill="#FFFFFF" />
          {/* Inserted test strip */}
          <rect x="44" y="152" width="18" height="32" rx="3" fill="#FFFFFF" stroke="#B6CAD3" strokeWidth="1.5" />
          <rect x="48" y="170" width="10" height="10" rx="2" fill="#FF4935" opacity="0.85" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label={alt}
    >
      <defs>
        <linearGradient id="fullBodyBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECF6F4" />
          <stop offset="55%" stopColor="#F5FAF9" />
          <stop offset="100%" stopColor="#E2F1EC" />
        </linearGradient>
        <radialGradient id="vitalCore" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FF5F4F" />
          <stop offset="60%" stopColor="#D71E24" />
          <stop offset="100%" stopColor="#8E1019" />
        </radialGradient>
        <filter id="fullDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#09254A" floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="400" height="240" fill="url(#fullBodyBg)" />
      {/* Subtle wellness diagnostic rings */}
      <circle cx="212" cy="118" r="88" fill="none" stroke="#008477" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.3" />
      <circle cx="212" cy="118" r="66" fill="#FFFFFF" opacity="0.6" />
      {/* Anatomical stylized heart & vitality symbol */}
      <g filter="url(#fullDrop)" transform="translate(212, 118)">
        {/* Aorta arches */}
        <path d="M-8 -56 C-8 -74, 18 -76, 20 -52" fill="none" stroke="#C92229" strokeWidth="12" strokeLinecap="round" />
        <path d="M-24 -44 C-24 -60, -12 -64, -10 -46" fill="none" stroke="#1E6B8A" strokeWidth="9" strokeLinecap="round" />
        {/* Heart body */}
        <path
          d="M-42 -12 C-48 -42, -14 -56, 2 -36 C18 -54, 48 -38, 44 -6 C40 34, 8 58, -4 64 C-22 52, -38 24, -42 -12 Z"
          fill="url(#vitalCore)"
        />
        <path
          d="M-24 -22 C-20 -34, -8 -36, -2 -28"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.4"
        />
        {/* Clean white wellness cross emblem */}
        <rect x="-5" y="-14" width="10" height="32" rx="3" fill="#FFFFFF" opacity="0.92" />
        <rect x="-16" y="-3" width="32" height="10" rx="3" fill="#FFFFFF" opacity="0.92" />
      </g>
    </svg>
  );
};

export const ArticleIllustration: React.FC<{
  type: 'bp' | 'nutrition' | 'checkups' | 'glucose';
  alt: string;
  className?: string;
}> = ({ type, alt, className = '' }) => {
  if (type === 'bp') {
    return (
      <svg viewBox="0 0 420 230" className={`w-full h-full object-cover ${className}`} role="img" aria-label={alt}>
        <defs>
          <linearGradient id="bpWood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EDE8DF" />
            <stop offset="100%" stopColor="#DDD4C6" />
          </linearGradient>
          <filter id="artShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#2A241C" floodOpacity="0.18" />
          </filter>
        </defs>
        <rect width="420" height="230" fill="url(#bpWood)" />
        {/* Soft natural daylight gradient */}
        <ellipse cx="120" cy="40" rx="180" ry="90" fill="#FFFFFF" opacity="0.35" />
        {/* Rolled dark-slate BP cuff on right */}
        <g filter="url(#artShadow)">
          <rect x="242" y="72" width="118" height="108" rx="16" fill="#526271" />
          <rect x="256" y="84" width="90" height="84" rx="10" fill="#435260" />
          <path d="M242 132 C218 134, 212 162, 186 154" fill="none" stroke="#364452" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* Digital BP Monitor unit */}
        <g filter="url(#artShadow)">
          <rect x="64" y="42" width="150" height="148" rx="22" fill="#F9FBFB" stroke="#D5DEE2" strokeWidth="2" />
          <rect x="82" y="60" width="114" height="74" rx="10" fill="#DCE8E4" stroke="#B7CCC5" strokeWidth="1.5" />
          <text x="148" y="92" textAnchor="end" fill="#09254A" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="24">
            118
          </text>
          <text x="148" y="116" textAnchor="end" fill="#09254A" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="19">
            76
          </text>
          <text x="184" y="92" textAnchor="end" fill="#008477" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="9">
            SYS
          </text>
          <text x="184" y="116" textAnchor="end" fill="#008477" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="9">
            DIA
          </text>
          <text x="92" y="124" fill="#009747" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="10">
            ♥ 72
          </text>
          <circle cx="139" cy="160" r="14" fill="#008477" />
          <rect x="133" y="154" width="12" height="12" rx="3" fill="#FFFFFF" opacity="0.9" />
        </g>
      </svg>
    );
  }

  if (type === 'nutrition') {
    return (
      <svg viewBox="0 0 420 230" className={`w-full h-full object-cover ${className}`} role="img" aria-label={alt}>
        <defs>
          <linearGradient id="nutBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFF7F2" />
            <stop offset="100%" stopColor="#DFEFE6" />
          </linearGradient>
          <filter id="bowlShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#09254A" floodOpacity="0.14" />
          </filter>
        </defs>
        <rect width="420" height="230" fill="url(#nutBg)" />
        {/* Clean wooden tabletop edge */}
        <rect x="0" y="160" width="420" height="70" fill="#E8DFD1" opacity="0.55" />
        {/* Ceramic bowl */}
        <g filter="url(#bowlShadow)">
          <circle cx="210" cy="116" r="88" fill="#FFFFFF" stroke="#DCE7E2" strokeWidth="3" />
          <circle cx="210" cy="116" r="76" fill="#F4F9F5" />
          {/* Fresh spinach & leafy greens */}
          <circle cx="174" cy="96" r="24" fill="#2E9D53" />
          <circle cx="192" cy="78" r="22" fill="#3FB665" />
          <circle cx="162" cy="122" r="20" fill="#1F8544" />
          {/* Broccoli & avocado slices */}
          <ellipse cx="182" cy="144" rx="26" ry="14" transform="rotate(-18 182 144)" fill="#78C257" />
          <ellipse cx="184" cy="144" rx="16" ry="7" transform="rotate(-18 184 144)" fill="#CFE88C" />
          {/* Golden grains & chickpeas */}
          <circle cx="242" cy="136" r="26" fill="#F2B84B" />
          <circle cx="234" cy="130" r="6" fill="#E19A2B" />
          <circle cx="250" cy="142" r="6" fill="#E19A2B" />
          <circle cx="246" cy="124" r="5" fill="#F8D27D" />
          {/* Cherry tomatoes & carrots */}
          <circle cx="238" cy="86" r="15" fill="#EF4B38" />
          <circle cx="233" cy="81" r="4" fill="#FF9285" />
          <circle cx="260" cy="104" r="13" fill="#F26C2C" />
          <circle cx="214" cy="108" r="11" fill="#F79839" />
          {/* Seeds & herbs */}
          <circle cx="212" cy="138" r="3" fill="#FFFFFF" />
          <circle cx="222" cy="148" r="3" fill="#FFFFFF" />
          <circle cx="204" cy="126" r="2.5" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (type === 'checkups') {
    return (
      <svg viewBox="0 0 420 230" className={`w-full h-full object-cover ${className}`} role="img" aria-label={alt}>
        <defs>
          <linearGradient id="sunriseSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE8BE" />
            <stop offset="52%" stopColor="#F8C784" />
            <stop offset="100%" stopColor="#E69E60" />
          </linearGradient>
          <radialGradient id="sunDisc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="55%" stopColor="#FFE196" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F8C784" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="230" fill="url(#sunriseSky)" />
        {/* Warm morning sun */}
        <circle cx="262" cy="126" r="95" fill="url(#sunDisc)" />
        {/* Rolling hills silhouette */}
        <path d="M0 176 Q110 144 218 172 T420 162 L420 230 L0 230 Z" fill="#A56846" opacity="0.55" />
        <path d="M0 192 Q140 168 272 194 T420 184 L420 230 L0 230 Z" fill="#6F4432" opacity="0.72" />
        {/* Person stretching peacefully into the morning light */}
        <g transform="translate(178, 86)">
          <circle cx="0" cy="24" r="14" fill="#3B2B28" />
          {/* Raised arms arching gracefully */}
          <path
            d="M-6 40 C-36 16, -26 -24, 14 -24 C34 -24, 38 6, 14 38"
            fill="none"
            stroke="#3B2B28"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Torso */}
          <path d="M-20 42 L20 42 L26 144 L-26 144 Z" rx="12" fill="#463532" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 230" className={`w-full h-full object-cover ${className}`} role="img" aria-label={alt}>
      <defs>
        <linearGradient id="glucArtBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EBF8F2" />
          <stop offset="100%" stopColor="#D7EFE4" />
        </linearGradient>
      </defs>
      <rect width="420" height="230" fill="url(#glucArtBg)" />
      <rect x="52" y="34" width="316" height="162" rx="20" fill="#FFFFFF" opacity="0.92" />
      <path
        d="M84 146 C126 138, 152 94, 198 104 C244 114, 272 78, 336 86"
        fill="none"
        stroke="#009747"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="198" cy="104" r="8" fill="#008477" />
      <circle cx="282" cy="86" r="8" fill="#009747" />
      <text x="84" y="72" fill="#09254A" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="16">
        HbA1c &amp; Daily Rhythm
      </text>
      <text x="84" y="176" fill="#5A7280" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fontSize="11">
        Balanced Meals · Post-Meal Walk · Regular Screening
      </text>
    </svg>
  );
};
