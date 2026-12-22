import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible section for navigation highlighting once main content mounts.
 */
export function useScrollSpy(sectionIds, isReady = true) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!isReady) return undefined;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 130;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, isReady]);

  return activeId;
}
