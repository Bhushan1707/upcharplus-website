import React from 'react';

interface ProfileSectionHeaderProps {
  id?: string;
  prefix: string;
  highlight: string;
  subtitle?: string | null;
}

export const ProfileSectionHeader: React.FC<ProfileSectionHeaderProps> = ({
  id,
  prefix,
  highlight,
  subtitle,
}) => {
  return (
    <div className="mb-6 sm:mb-7">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="w-[3.5px] h-7 rounded-full bg-gradient-to-b from-[#079B50] to-[#0C9488] shrink-0"
        />
        <h2
          id={id}
          className="font-heading text-[22px] sm:text-[26px] lg:text-[28px] font-bold leading-[1.2] tracking-[-0.022em] text-[#102B50] text-balance"
        >
          <span>{prefix}</span>
          <span className="text-[#079B50]">{highlight}</span>
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2 ml-[15.5px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4A6170] max-w-[740px]">
          {subtitle}
        </p>
      )}
    </div>
  );
};
