import React from 'react';

interface IconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.5 11.8a8.5 8.5 0 0 1-12.55 7.47L3.5 20.5l1.28-4.24A8.5 8.5 0 1 1 20.5 11.8Z" />
    <path d="M9.4 8.9c-.2-.45-.4-.46-.6-.47h-.5c-.2 0-.5.08-.75.35-.25.27-.96.94-.96 2.28s.98 2.65 1.12 2.83c.14.18 1.9 3.04 4.7 4.14 2.32.91 2.8.73 3.3.68.5-.05 1.63-.66 1.86-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32-.27-.14-1.63-.8-1.88-.9-.25-.09-.43-.14-.62.14-.18.27-.7.9-.86 1.08-.16.18-.32.2-.59.07-.27-.14-1.16-.43-2.2-1.36-.82-.73-1.37-1.63-1.53-1.9-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.48-.84-2.02Z" />
  </svg>
);

export const CalendarPlusBannerIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="10" width="34" height="31" rx="7" />
    <path d="M16 6v7M32 6v7M7 19h34" />
    <path d="M24 25v10M19 30h10" />
  </svg>
);
