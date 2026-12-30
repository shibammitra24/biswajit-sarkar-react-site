import { useLayoutEffect, useRef } from 'react';

/* For lists that open one item at a time. Closing an item above the pressed button would move that
   button off a small screen, so this scrolls the page by the same amount. Call the returned function
   with the button just before changing `active`. */
export function useKeepInPlace(active) {
  const pressed = useRef(null);

  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { button, top } = pressed.current;
    pressed.current = null;
    const moved = button.getBoundingClientRect().top - top;
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' });
  }, [active]);

  return (button) => {
    pressed.current = button ? { button, top: button.getBoundingClientRect().top } : null;
  };
}
