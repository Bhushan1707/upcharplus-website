import React from 'react';
import type { TeamMember } from '../../config/teamData';
import { getMemberInitials } from '../../utils/profileUtils';
import { ClinicImage } from '../MedicalVisuals';

interface MemberPortraitProps {
  member: TeamMember;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
  eager?: boolean;
  showMonogram?: boolean;
  pendingLabel?: string;
}

export const MemberPortrait: React.FC<MemberPortraitProps> = ({
  member,
  className = '',
  aspectClass = 'aspect-[4/5]',
  compact = false,
  eager = false,
  showMonogram = false,
  pendingLabel,
}) => {
  const hasPhoto = Boolean(member.profileImage);
  const initials = getMemberInitials(member.displayName || member.fullName);

  return (
    <div
      data-portrait-mask
      className={`relative overflow-hidden bg-gradient-to-b from-[#EDF9F3] via-[#E2F4EC] to-[#D2EDE1] ${aspectClass} ${className}`}
    >
      <div
        data-portrait-inner
        className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.025]"
      >
        {hasPhoto && member.profileImage ? (
          <ClinicImage
            src={member.profileImage}
            alt={member.imageAlt || `${member.fullName}, ${member.designation}`}
            className="w-full h-full object-cover"
            objectPosition="center 18%"
            eager={eager}
          />
        ) : (
          <div
            role="img"
            aria-label={`${member.fullName} — ${pendingLabel ?? 'professional portrait placeholder pending approved clinic photograph'}`}
            className="relative w-full h-full flex items-end justify-center select-none overflow-hidden"
          >
            {/* Soft studio radial luminance behind portrait frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.86)_0%,rgba(232,247,240,0.28)_55%,rgba(191,231,213,0.42)_100%)]"
            />

            {/* Delicate organic botanical arcs echoing Upchar PLUS curves */}
            <svg
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 opacity-40"
            >
              <circle cx="150" cy="90" r="88" stroke="#0C9488" strokeWidth="1" strokeOpacity="0.35" />
              <circle cx="150" cy="90" r="58" stroke="#079B50" strokeWidth="1" strokeOpacity="0.24" />
            </svg>

            {/* Refined Initials Badge (compact initials-only pill on thumbnails, full badge on hero) */}
            {showMonogram &&
              (compact ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 z-20 flex items-center justify-center rounded-lg bg-white/88 backdrop-blur-md border border-white/95 px-1.5 py-0.5 shadow-[0_4px_12px_rgba(16,43,80,0.08)]"
                >
                  <span className="font-heading text-[10px] font-bold tracking-[0.06em] text-[#102B50]">
                    {initials}
                  </span>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 left-5 z-20 flex items-center gap-2 rounded-xl bg-white/85 backdrop-blur-md border border-white/95 px-3 py-1.5 shadow-[0_6px_18px_rgba(16,43,80,0.08)]"
                >
                  <span className="font-heading text-[13px] font-bold tracking-[0.06em] text-[#102B50]">
                    {initials}
                  </span>
                  <span className="h-3 w-px bg-[#CDE7DB]" />
                  <span className="text-[11px] font-medium text-[#087A48]">
                    {pendingLabel ?? 'Portrait Pending'}
                  </span>
                </div>
              ))}

            {/* Refined Neutral Executive / Medical Silhouette */}
            <svg
              viewBox="0 0 220 240"
              fill="none"
              aria-hidden="true"
              className={`relative z-10 w-auto ${
                compact ? 'h-[82%]' : 'h-[84%]'
              } max-w-[84%] text-[#1B4A59]`}
            >
              <defs>
                <linearGradient
                  id={`silhouette-${member.slug}`}
                  x1="110"
                  y1="30"
                  x2="110"
                  y2="240"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1D5F6A" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#102B50" stopOpacity="0.48" />
                </linearGradient>
              </defs>
              {/* Head */}
              <circle cx="110" cy="76" r="36" fill={`url(#silhouette-${member.slug})`} />
              {/* Shoulders / Tailored Blazer / Coat Silhouette */}
              <path
                d="M32 240 C34 176, 62 138, 110 138 C158 138, 186 176, 188 240 Z"
                fill={`url(#silhouette-${member.slug})`}
              />
              {/* Subtle collar contour line */}
              <path
                d="M84 142 L110 176 L136 142"
                stroke="#FFFFFF"
                strokeOpacity="0.52"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
