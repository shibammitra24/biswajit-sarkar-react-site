import AnimatedArt from '../common/AnimatedArt';

/* Bottom book first */
const BOOKS = [
  { title: 'Trademark', x: 116, width: 400, fill: '#133c6e', text: '#fff' },
  { title: 'Copyright', x: 140, width: 380, fill: '#fdfaf6', text: '#0a1f3d' },
  { title: 'Corporate Law', x: 108, width: 392, fill: '#5b9bf0', text: '#0a1f3d' },
  { title: 'Patent', x: 146, width: 350, fill: '#ff7a30', text: '#0a1f3d' },
];
const HEIGHT = 58;

/* The subjects an intern learns, stacked as books, with a graduation cap on top.
   The cap is fixed to the top book, so only its tassel moves once it has landed. */
export default function CareerArt({ t }) {
  return (
    <AnimatedArt viewBox="60 0 520 460">
      {BOOKS.map(({ title, x, width, fill, text }, i) => {
        const y = 392 - i * (HEIGHT + 2);
        return (
          <g key={title} className="career-drop" style={{ '--i': i }}>
            <rect x={x} y={y} width={width} height={HEIGHT} rx="10" fill={fill} />
            <path
              d={`M${x + 26} ${y}V${y + HEIGHT}M${x + width - 26} ${y}V${y + HEIGHT}`}
              stroke={text}
              strokeOpacity="0.45"
              strokeWidth="4"
            />
            <text x={x + width / 2} y={y + 39} fontSize="28" style={{ fill: text }}>
              {t(title)}
            </text>
          </g>
        );
      })}
      <g className="career-drop" style={{ '--i': 4.6 }}>
        <path d="M242 130V186C242 220 398 220 398 186V130Z" fill="#0a1f3d" />
        <path d="M320 44L496 106 320 168 144 106Z" fill="#133c6e" />
        <circle cx="320" cy="106" r="8" fill="#ff7a30" />
        <path d="M320 106L458 120" stroke="#ff7a30" strokeWidth="6" strokeLinecap="round" />
        <g className="career-tassel">
          <path d="M458 120V172" stroke="#ff7a30" strokeWidth="6" strokeLinecap="round" />
          <path d="M449 170H467L472 206H444Z" fill="#ff7a30" />
        </g>
      </g>
    </AnimatedArt>
  );
}
