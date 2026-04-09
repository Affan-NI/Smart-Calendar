import { useEffect } from 'react';

interface UseKeyboardNavigationProps {
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  onPreviousMonth,
  onNextMonth,
  onToday,
  enabled = true,
}: UseKeyboardNavigationProps) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          onPreviousMonth();
          break;
        case 'ArrowRight':
          event.preventDefault();
          onNextMonth();
          break;
        case 'Home':
          event.preventDefault();
          onToday();
          break;
        case 't':
        case 'T':
          if (!event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault();
            onToday();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onPreviousMonth, onNextMonth, onToday, enabled]);
}
