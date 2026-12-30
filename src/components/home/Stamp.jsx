/* A postage stamp whose picture shows what the letter is about. */
const PICTURES = {
  trademark: {
    paper: '#a5cbfc',
    art: (
      <>
        <circle cx="50" cy="60" r="29" fill="none" stroke="#0a1f3d" strokeWidth="7" />
        <path fill="none" stroke="#0a1f3d" strokeWidth="7" d="M42 77V45h10a9 9 0 0 1 0 18H42m11 0 8 14" />
      </>
    ),
  },
  restaurant: {
    paper: '#ff7a30',
    art: (
      <>
        <path fill="#fff" d="M20 74a30 30 0 0 1 60 0Z" />
        <circle cx="50" cy="40" r="5" fill="#fff" />
        <rect x="14" y="78" width="72" height="7" rx="3.5" fill="#0a1f3d" />
        <path fill="none" stroke="#ff7a30" strokeWidth="4" strokeLinecap="round" d="M30 68a21 21 0 0 1 12-14" />
      </>
    ),
  },
  time: {
    paper: '#133c6e',
    art: (
      <>
        <circle cx="50" cy="60" r="31" fill="#fff" />
        <path fill="none" stroke="#133c6e" strokeWidth="6" strokeLinecap="round" d="M50 40v20" />
        <path fill="none" stroke="#ff7a30" strokeWidth="6" strokeLinecap="round" d="m50 60 14 9" />
      </>
    ),
  },
  deadline: {
    paper: '#cfe3fd',
    art: (
      <>
        <rect x="21" y="35" width="58" height="54" rx="6" fill="#fff" />
        <path fill="#133c6e" d="M21 50v-9a6 6 0 0 1 6-6h46a6 6 0 0 1 6 6v9Z" />
        <path stroke="#133c6e" strokeWidth="6" strokeLinecap="round" d="M36 29v9M64 29v9" />
        <path fill="none" stroke="#ff7a30" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" d="m38 69 9 9 16-17" />
      </>
    ),
  },
  world: {
    paper: '#ffc9a8',
    art: (
      <>
        <circle cx="50" cy="60" r="31" fill="#133c6e" />
        <path fill="none" stroke="#fff" strokeWidth="3" d="M19 60h62M24 44h52M24 76h52M50 29v62" />
        <ellipse cx="50" cy="60" rx="15" ry="31" fill="none" stroke="#fff" strokeWidth="3" />
      </>
    ),
  },
};

export default function Stamp({ picture }) {
  const { paper, art } = PICTURES[picture];
  return (
    <svg className="letter-stamp" viewBox="0 0 100 120" aria-hidden="true">
      <rect width="100" height="120" fill={paper} />
      {/* The holes along the edge, in the colour of the letter */}
      <rect width="100" height="120" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 10" />
      <rect x="9" y="9" width="82" height="102" fill="none" stroke="#fff" strokeWidth="2" />
      {art}
    </svg>
  );
}
