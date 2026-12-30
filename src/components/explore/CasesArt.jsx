import AnimatedArt from '../common/AnimatedArt';

const NAVY = '#133c6e';
const ORANGE = '#ff7a30';

function Seal({ x, y, letter, fill, step }) {
  return (
    <g className="art-seal" style={{ '--i': step }}>
      <circle cx={x} cy={y} r="38" fill={fill} />
      <text x={x} y={y + 15} fontSize="42" style={{ fill: '#fff' }}>
        {letter}
      </text>
    </g>
  );
}

/* The firm's three landmark cases, sealed one after another: a street address and a saree border
   registered as trademarks, and a name protected by copyright. */
export default function CasesArt() {
  return (
    <AnimatedArt>
      <rect x="40" y="34" width="430" height="122" rx="16" fill={NAVY} />
      <rect x="50" y="44" width="410" height="102" rx="9" fill="none" stroke="#fff" strokeWidth="3" />
      <text x="255" y="110" fontSize="42" style={{ fill: '#fff' }}>
        6 Ballygunge Place
      </text>
      <Seal x={470} y={48} letter="R" fill={ORANGE} step={0} />

      <path d="M180 182H610V292Q556 308 502 292T395 292 287 292 180 292Z" fill="#fff" />
      {[
        ['M180 202H610', 7],
        ['M180 220H610', 7],
        ['M180 252H610', 28],
      ].map(([d, width], i) => (
        <path
          key={d}
          d={d}
          pathLength="1"
          strokeWidth={width}
          className="case-stripe"
          style={{ '--i': i }}
        />
      ))}
      <Seal x={196} y={292} letter="R" fill={ORANGE} step={1} />

      <rect x="60" y="340" width="440" height="96" rx="14" fill="#a5cbfc" />
      <text x="280" y="400" fontSize="36">
        Missionaries of Charity
      </text>
      <Seal x={500} y={352} letter="C" fill={ORANGE} step={2} />
    </AnimatedArt>
  );
}
