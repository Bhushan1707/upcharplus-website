import React, { useCallback, useEffect, useRef } from 'react';
import type { NavMenuItem } from '../../config/navigationConfig';
import { NavigationItem } from './NavigationItem';

interface DesktopNavigationProps {
  items: NavMenuItem[];
  activeParentId: string | null;
  activeChildId: string | null;
  openDropdownId: string | null;
  setOpenDropdownId: React.Dispatch<React.SetStateAction<string | null>>;
  onNavigate: (href: string, id: string) => void;
}

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  items,
  activeParentId,
  activeChildId,
  openDropdownId,
  setOpenDropdownId,
  onNavigate,
}) => {
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const handleOpen = useCallback(
    (id: string) => {
      clearCloseTimer();
      setOpenDropdownId(id);
    },
    [clearCloseTimer, setOpenDropdownId]
  );

  const handleToggle = useCallback(
    (id: string) => {
      clearCloseTimer();
      setOpenDropdownId((prev) => (prev === id ? null : id));
    },
    [clearCloseTimer, setOpenDropdownId]
  );

  const handleScheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      closeTimerRef.current = null;
    }, 170);
  }, [clearCloseTimer, setOpenDropdownId]);

  const handleCloseImmediate = useCallback(() => {
    clearCloseTimer();
    setOpenDropdownId(null);
  }, [clearCloseTimer, setOpenDropdownId]);

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden min-[1200px]:flex items-center justify-center gap-5 xl:gap-7 2xl:gap-8"
    >
      {items.map((item, idx) => (
        <NavigationItem
          key={item.id}
          item={item}
          isActive={activeParentId === item.id}
          activeChildId={activeParentId === item.id ? activeChildId : null}
          isOpen={openDropdownId === item.id}
          alignRight={idx >= items.length - 2}
          onOpen={handleOpen}
          onToggle={handleToggle}
          onScheduleClose={handleScheduleClose}
          onCloseImmediate={handleCloseImmediate}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
};
