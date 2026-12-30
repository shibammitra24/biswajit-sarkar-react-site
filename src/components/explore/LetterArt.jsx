import AnimatedArt from '../common/AnimatedArt';

/* A client's letter rises out of an airmail envelope, as on the home page. */
export default function LetterArt() {
  return (
    <AnimatedArt>
      <pattern id="airmail" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="64" height="64" fill="#fff" />
        <rect width="18" height="64" fill="#133c6e" />
        <rect x="32" width="18" height="64" fill="#ff7a30" />
      </pattern>
      <path d="M100 216L320 66 540 216V440H100Z" fill="#133c6e" />
      <g className="letter-rise">
        <rect x="140" y="24" width="360" height="330" rx="8" fill="#fdfaf6" />
        <path
          d="M176 104V84C176 66 186 56 204 54V66C196 68 192 74 192 82H206V104ZM216 104V84C216 66 226 56 244 54V66C236 68 232 74 232 82H246V104Z"
          fill="#ff7a30"
        />
        {[
          [140, 280],
          [170, 240],
          [200, 262],
        ].map(([y, width], i) => (
          <path
            key={y}
            d={`M180 ${y}h${width}`}
            pathLength="1"
            className="letter-writing"
            style={{ '--i': i }}
          />
        ))}
      </g>
      <path d="M100 216L320 356 540 216V426Q540 440 526 440H114Q100 440 100 426Z" fill="url(#airmail)" />
      <path d="M116 245L320 375 524 245V424H116Z" fill="#fff" />
    </AnimatedArt>
  );
}
