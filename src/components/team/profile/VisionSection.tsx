import React from 'react';
import { Check, Target } from 'lucide-react';
import type { ProfileVisionConfig } from '../../../config/teamData';
import { TEAM_IMAGES } from '../../../config/teamAssets';
import { getResponsiveImageProps } from '../../MedicalVisuals';

interface VisionSectionProps {
  vision: ProfileVisionConfig | null;
}

export const VisionSection: React.FC<VisionSectionProps> = ({ vision }) => {
  if (!vision) return null;

  return (
    <section
      aria-labelledby="profile-vision-heading"
      data-profile-reveal
      className="pt-10 sm:pt-12"
    >
      <div className="profile-glass-panel relative overflow-hidden rounded-[24px]">
        {/* Subtle edge-blended medical stethoscope visual on right (matching reference) */}
        {vision.showMedicalVisual && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] select-none lg:block"
          >
            <img
              {...getResponsiveImageProps(TEAM_IMAGES.ctaStethoscope)}
              src={TEAM_IMAGES.ctaStethoscope}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(248, 252, 250, 1) 0%, rgba(244, 251, 247, 0.88) 32%, rgba(234, 248, 241, 0.28) 76%, rgba(234, 248, 241, 0.14) 100%)',
              }}
            />
          </div>
        )}

        <div className="relative z-10 p-6 sm:p-8 lg:p-9">
          {/* Header + Intro row */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex items-center gap-4 lg:min-w-[270px] lg:shrink-0">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E8F8F0] border border-[#079B50]/16 shadow-[0_6px_18px_rgba(7,155,80,0.1)]">
                <Target className="h-7 w-7 text-[#079B50]" aria-hidden="true" />
              </div>

              <h2
                id="profile-vision-heading"
                className="text-[22px] sm:text-[25px] font-bold leading-[1.2] tracking-[-0.02em] text-[#102B50]"
              >
                {vision.titlePrefix}
                <span className="block text-[#079B50]">{vision.titleHighlight}</span>
              </h2>
            </div>

            <div className="hidden h-14 w-px bg-[#102B50]/12 lg:block shrink-0" aria-hidden="true" />

            <p className="max-w-[52ch] text-[15px] sm:text-[15.5px] leading-[1.7] text-[#28405A]">
              {vision.intro}
            </p>
          </div>

          {/* Vision Objectives Checklist */}
          {vision.objectives.length > 0 && (
            <ul className="mt-6 grid max-w-4xl grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-t border-[#102B50]/8 pt-6">
              {vision.objectives.map((objective, idx) => (
                <li
                  key={`vision-obj-${idx}`}
                  className="flex items-start gap-2.5 text-[14px] sm:text-[14.5px] leading-[1.55] text-[#2B435D]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F8F0] text-[#079B50]">
                    <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Closing Vision Statement */}
          {vision.closing && (
            <p className="mt-5 max-w-3xl border-t border-[#079B50]/14 pt-4 text-[14.5px] sm:text-[15.5px] font-semibold leading-[1.6] text-[#102B50]">
              {vision.closing}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
