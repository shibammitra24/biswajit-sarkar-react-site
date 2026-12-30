import AnimatedArt from '../common/AnimatedArt';

const NAVY = '#133c6e';
const ORANGE = '#ff7a30';
const PAPER = '#fdfaf6';

/* One picture for each kind of business the firm works with, drawn 100 by 100. */
const TILES = [
  {
    id: 'food',
    paper: PAPER,
    art: (
      <>
        <path d="M20 42H68V64A18 18 0 0 1 50 82H38A18 18 0 0 1 20 64Z" fill={NAVY} />
        <path d="M68 50h6a10 10 0 0 1 0 20h-9" fill="none" stroke={NAVY} strokeWidth="6" />
        <path d="M35 32V19M52 32V19" stroke={ORANGE} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'garments',
    paper: ORANGE,
    art: <path d="M34 20C42 29 58 29 66 20L88 31 79 52 70 47V82H30V47L21 52 12 31Z" fill={PAPER} />,
  },
  {
    id: 'engineering',
    paper: NAVY,
    art: (
      <>
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke={PAPER}
          strokeWidth="12"
          pathLength="16"
          strokeDasharray="1 1"
        />
        <circle cx="50" cy="50" r="29" fill={PAPER} />
        <circle cx="50" cy="50" r="11" fill={ORANGE} />
      </>
    ),
  },
  {
    id: 'technology',
    paper: '#5b9bf0',
    art: (
      <>
        <rect x="20" y="24" width="60" height="42" rx="6" fill={NAVY} />
        <rect x="26" y="30" width="48" height="30" rx="2" fill={PAPER} />
        <rect x="10" y="70" width="80" height="9" rx="4.5" fill={NAVY} />
      </>
    ),
  },
  {
    id: 'restaurants',
    paper: NAVY,
    art: (
      <>
        <path d="M18 66a32 32 0 0 1 64 0Z" fill={ORANGE} />
        <circle cx="50" cy="29" r="5.5" fill={ORANGE} />
        <rect x="12" y="71" width="76" height="8" rx="4" fill={PAPER} />
      </>
    ),
  },
  {
    id: 'pharmaceuticals',
    paper: PAPER,
    art: (
      <g transform="rotate(42 50 50)">
        <path d="M31 50V31a19 19 0 0 1 38 0V50Z" fill={ORANGE} />
        <path d="M31 50H69V69a19 19 0 0 1-38 0Z" fill={NAVY} />
      </g>
    ),
  },
  {
    id: 'education',
    paper: ORANGE,
    art: (
      <>
        <path d="M50 31C40 23 26 23 14 27V77C26 73 40 73 50 81 60 73 74 73 86 77V27C74 23 60 23 50 31Z" fill={PAPER} />
        <path d="M50 31V80" stroke={NAVY} strokeWidth="5" />
      </>
    ),
  },
  {
    id: 'medical',
    paper: '#5b9bf0',
    art: <path d="M39 18H61V39H82V61H61V82H39V61H18V39H39Z" fill={PAPER} />,
  },
  {
    id: 'advertising',
    paper: NAVY,
    art: (
      <>
        <path d="M14 40H32L64 21V79L32 60H14Z" fill={PAPER} />
        <path d="M74 38a16 16 0 0 1 0 24" fill="none" stroke={ORANGE} strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
];

export default function ClientsArt() {
  return (
    <AnimatedArt viewBox="96 6 448 448">
      {TILES.map(({ id, paper, art }, i) => (
        <g key={id} transform={`translate(${104 + (i % 3) * 148} ${14 + Math.floor(i / 3) * 148})`}>
          <g className="client-tile" style={{ '--i': (i * 4) % 9 }}>
            <rect width="136" height="136" rx="24" fill={paper} />
            <g transform="translate(18 18)">{art}</g>
          </g>
        </g>
      ))}
    </AnimatedArt>
  );
}
