import { useEffect } from 'react';

// Sets the tab title and starts the new screen from the top.
export function usePage(title) {
  useEffect(() => {
    document.title = title ? `${title} | LeftoverAI` : 'LeftoverAI';
    window.scrollTo(0, 0);
  }, [title]);
}
