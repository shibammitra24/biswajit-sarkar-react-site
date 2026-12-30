import AnimatedArt from '../common/AnimatedArt';

const ROWS = [172, 124, 150, 186, 132, 164]; // lengths of the names on the list
const COLOURS = ['#133c6e', '#ff7a30', '#5b9bf0'];

/* A list of institutions, ticked one after another. */
export default function ReferencesArt() {
  return (
    <AnimatedArt>
      <rect x="164" y="34" width="372" height="416" rx="16" fill="#a5cbfc" />
      <rect x="130" y="10" width="372" height="416" rx="16" fill="#fdfaf6" />
      <rect x="166" y="44" width="150" height="18" rx="9" fill="#133c6e" />
      {ROWS.map((width, i) => {
        const y = 112 + i * 54;
        return (
          <g key={y} style={{ '--i': i }}>
            <circle cx="182" cy={y} r="16" fill={COLOURS[i % 3]} />
            <rect x="214" y={y - 7} width={width} height="14" rx="7" fill="#cfe3fd" />
            <path d={`M430 ${y}l11 12 22-25`} pathLength="1" className="ref-tick" />
          </g>
        );
      })}
    </AnimatedArt>
  );
}
