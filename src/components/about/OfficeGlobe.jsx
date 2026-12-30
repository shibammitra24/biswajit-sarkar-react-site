import AnimatedArt from '../common/AnimatedArt';
import { cities, grid, land } from '../../data/officeGlobe';

const [hub, ...others] = cities;

/* The firm's nine office cities, with routes drawn from the head office in Kolkata. */
export default function OfficeGlobe() {
  return (
    <AnimatedArt viewBox="90 10 460 440">
      <circle cx="320" cy="230" r="206" fill="#fdfaf6" />
      <path d={grid} className="globe-grid" />
      <path d={land} fill="#133c6e" />
      {others.map(({ name, at: [x, y], route }, i) => (
        <g key={name} style={{ '--i': i }}>
          <path d={route} pathLength="1" className="globe-line" />
          <circle cx={x} cy={y} r="7" className="globe-dot" />
        </g>
      ))}
      <circle cx={hub.at[0]} cy={hub.at[1]} r="10" className="globe-hub-ring" />
      <circle cx={hub.at[0]} cy={hub.at[1]} r="10" className="globe-dot globe-hub" />
    </AnimatedArt>
  );
}
