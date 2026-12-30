import { useRef } from 'react';
import useOnScreen from '../../hooks/useOnScreen';

/* Frame of every animated drawing. The drawing only moves while it is on the screen. */
export default function AnimatedArt({ viewBox = '0 0 640 460', align = 'xMidYMid', children }) {
  const ref = useRef(null);
  const onScreen = useOnScreen(ref);

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={`${align} meet`}
      className={onScreen ? 'practice-art' : 'practice-art is-paused'}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
