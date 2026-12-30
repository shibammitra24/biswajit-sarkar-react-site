import AnimatedArt from '../common/AnimatedArt';

const NAVY = '#133c6e';
const BLUE = '#5b9bf0';
const PALE = '#a5cbfc';
const PAPER = '#fdfaf6';

/* The founder in orange, with colleagues around. The front row comes last, on top. */
const PEOPLE = [
  { x: 122, y: 150, fill: PALE },
  { x: 254, y: 118, fill: NAVY },
  { x: 386, y: 118, fill: BLUE },
  { x: 518, y: 150, fill: PAPER },
  { x: 64, y: 244, fill: NAVY },
  { x: 576, y: 244, fill: NAVY },
  { x: 190, y: 236, fill: BLUE },
  { x: 450, y: 236, fill: PALE },
  { x: 320, y: 226, fill: '#ff7a30' },
];

export default function TeamArt() {
  return (
    <AnimatedArt viewBox="0 60 640 400" align="xMidYMax">
      <clipPath id="team-floor">
        <rect width="640" height="460" />
      </clipPath>
      <g clipPath="url(#team-floor)">
        {PEOPLE.map(({ x, y, fill }, i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="team-person" style={{ '--i': i }}>
              <path
                d="M-72 340V126A72 72 0 0 1 72 126V340Z"
                fill={fill}
                className="team-shape"
              />
              <circle r="42" cy="4" fill={fill} className="team-shape team-head-shape" />
            </g>
          </g>
        ))}
      </g>
    </AnimatedArt>
  );
}
