import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { TeamMember } from '../../config/teamData';
import { keepConnectors } from '../../utils/profileUtils';
import { getTeamMemberPath } from '../../utils/routing';
import { MemberPortrait } from './MemberPortrait';

interface DoctorCardProps {
  /** Already localized */
  member: TeamMember;
  viewProfileLabel: string;
  portraitPendingLabel?: string;
  onSelect: (slug: string) => void;
  /** Padding around the photo, which sets the photo size */
  className: string;
}

/**
 * Doctor card shared by the Team and About pages. Text and button sizes follow the card's own width
 * (cqw), because the same screen gives very different card widths on the two pages.
 */
export const DoctorCard: React.FC<DoctorCardProps> = ({
  member,
  viewProfileLabel,
  portraitPendingLabel,
  onSelect,
  className,
}) => {
  const { title, responsibility, summary } = member.cardDesignation ?? {
    title: member.designation,
  };
  const detail = responsibility ?? summary;

  return (
    <a
      href={getTeamMemberPath(member.slug)}
      data-doctor-card
      onClick={(e) => {
        e.preventDefault();
        onSelect(member.slug);
      }}
      className={`group leadership-card leadership-card-doctor flex flex-col h-full focus-visible:outline-2 focus-visible:outline-[#008477] ${className}`}
    >
      <div className="rounded-[14px] overflow-hidden border border-white/90 shadow-[0_5px_14px_rgba(9,37,74,0.05)]">
        <MemberPortrait member={member} pendingLabel={portraitPendingLabel} compact />
      </div>

      {/* Runs slightly into the card padding, so titles stay on one line in narrow cards */}
      <div className="@container -mx-1.5 pt-4 pb-1.5 flex flex-col flex-1 items-center text-center">
        <h3 className="font-heading text-[clamp(14px,8.6cqw,20px)] font-bold leading-[1.26] text-[#09254A] group-hover:text-[#008477] transition-colors">
          {member.displayName}
        </h3>

        {member.qualification && (
          <span className="mt-2.5 inline-flex items-center justify-center rounded-[20px] bg-[#DDF5E8] px-[clamp(6px,5.5cqw,14px)] py-1 text-[clamp(11px,6.2cqw,13px)] font-semibold leading-[1.4] @max-[196px]:tracking-[-0.02em] text-[#087A48] whitespace-nowrap">
            {member.qualification}
          </span>
        )}

        <p className="mt-3 font-heading text-[clamp(13px,7.2cqw,16px)] font-semibold leading-[1.3] tracking-[-0.01em] text-[#09254A] text-balance">
          {keepConnectors(title)}
        </p>

        {detail && (
          <p className="mt-1 text-[clamp(12px,6.1cqw,13.5px)] leading-[1.45] tracking-[-0.01em] @max-[196px]:tracking-[-0.02em] text-[#405765] text-balance">
            {keepConnectors(detail)}
          </p>
        )}

        <div className="mt-auto pt-3.5 w-full flex flex-col items-center">
          <div
            aria-hidden="true"
            className="w-[86%] h-px bg-gradient-to-r from-transparent via-[#D2E9DE] to-transparent mb-4"
          />
          {/* The whole card is the link, so this only looks like a button */}
          <span className="leadership-pill-btn inline-flex items-center justify-center gap-2 px-[clamp(14px,11cqw,24px)] py-2.5 text-[clamp(12.5px,6.6cqw,14px)] font-semibold whitespace-nowrap">
            <span>{viewProfileLabel}</span>
            <ArrowRight
              className="leadership-btn-arrow w-4 h-4 stroke-[2.2] shrink-0"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
};
