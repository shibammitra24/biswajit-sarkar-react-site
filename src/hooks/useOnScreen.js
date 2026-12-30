import { useEffect, useState } from 'react';

/* True while at least 30% of the element is on the screen. */
export default function useOnScreen(ref) {
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return onScreen;
}
