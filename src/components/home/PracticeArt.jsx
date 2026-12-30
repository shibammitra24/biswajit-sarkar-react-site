import AnimatedArt from '../common/AnimatedArt';

/* One animated drawing for each practice area, by the ids in src/data/practiceAreas.js.
   Each shows the service itself, so that it is understood at once. Orange is what belongs to the client,
   navy is our work, grey is a copy or an opponent.

   The markup is the finished picture. In, Move and Line add one short movement, played once, each at a
   number of seconds from the start; the movement itself is in src/styles/practice-art.css. */

const ORANGE = '#ff7a30';
const NAVY = '#133c6e';
const PAPER = '#fdfaf6';
const BLUE = '#2b6cb8';
const SKY = '#5b9bf0';
const GREY = '#6a7f9d';
const RED = '#c2410c';
const INK = '#0a1f3d';

const timing = (at, from, origin) => ({ '--at': `${at}s`, '--from': from, '--origin': origin });

/* Appears, by default rising a little. */
function In({ at, from = 'translateY(26px)', children }) {
  return (
    <g className="story-in" style={timing(at, from)}>
      {children}
    </g>
  );
}
/* Waits at another place or angle, then moves to where it is drawn. */
function Move({ at, from, origin, children }) {
  return (
    <g className="story-move" style={timing(at, from, origin)}>
      {children}
    </g>
  );
}
/* A line that draws itself. */
function Line({ at, d, color = NAVY, width = 5 }) {
  return (
    <path
      d={d}
      pathLength="1"
      className="story-line"
      style={timing(at)}
      stroke={color}
      strokeWidth={width}
    />
  );
}

const STAMP = 'scale(1.8)';

function Badge({ x, y, r = 24, fill, at, children }) {
  return (
    <In at={at} from={STAMP}>
      <g transform={`translate(${x} ${y}) scale(${r / 24})`}>
        <circle r="24" fill={fill} />
        {children}
      </g>
    </In>
  );
}
function Tick(props) {
  return (
    <Badge fill={NAVY} {...props}>
      <path d="M-11 1L-3 9L12 -8" className="art-mark" />
    </Badge>
  );
}
function Cross(props) {
  return (
    <Badge fill={RED} {...props}>
      <path d="M-9 -9L9 9M9 -9L-9 9" className="art-mark" />
    </Badge>
  );
}
/* ®, © and other short signs. */
function Sign({ text, ...props }) {
  return (
    <Badge fill={NAVY} {...props}>
      <text y={text.length > 1 ? 8 : 10} fontSize={text.length > 1 ? 23 : 29} fill="#fff">
        {text}
      </text>
    </Badge>
  );
}
/* How long the right lasts. */
function Years({ x, y, at, count, t }) {
  return (
    <In at={at} from={STAMP}>
      <circle cx={x} cy={y} r="50" fill={NAVY} />
      <text x={x} y={y + 9} fontSize="46" fill="#fff">
        {count}
      </text>
      <text x={x} y={y + 30} fontSize="19" fill="#fff">
        {t('years')}
      </text>
    </In>
  );
}

/* Lines of text on a drawn page. */
function TextLines({ x, y, widths, gap = 24 }) {
  return widths.map((width, i) => (
    <rect key={i} x={x} y={y + i * gap} width={width} height="8" rx="4" fill="#b7cbe6" />
  ));
}
function Paper({ x, y, w, h, children }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAPER} />
      <path d={`M${x} ${y + 14}V${y + 8}A8 8 0 0 1 ${x + 8} ${y}H${x + w - 8}A8 8 0 0 1 ${x + w} ${y + 8}V${y + 14}Z`} fill={NAVY} />
      {children}
    </>
  );
}
function Person({ x, y, fill, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
      <circle r="38" />
      <path d="M-74 134C-74 82 -44 54 0 54S74 82 74 134Z" />
    </g>
  );
}
/* Point at an angle measured clockwise from the top. */
function polar(cx, cy, radius, angle) {
  const a = ((angle - 90) * Math.PI) / 180;
  return `${(cx + radius * Math.cos(a)).toFixed(1)} ${(cy + radius * Math.sin(a)).toFixed(1)}`;
}
const GEAR = Array.from({ length: 8 }, (_, i) => {
  const corners = [
    [36, -15],
    [56, -9],
    [56, 9],
    [36, 15],
  ];
  return `M${corners.map(([r, a]) => polar(0, 0, r, i * 45 + a)).join('L')}Z`;
}).join('');

function Bulb({ fill }) {
  return (
    <>
      <path
        d="M150 40A104 104 0 0 1 214 226C200 240 196 252 196 266H104C104 252 100 240 86 226A104 104 0 0 1 150 40Z"
        fill={fill}
      />
      <path d="M108 278H192V298H108ZM118 310H182V328H118Z" fill={NAVY} />
      <g transform="translate(150 146)" fill={PAPER}>
        <path d={GEAR} />
        <path fillRule="evenodd" d="M0 -42A42 42 0 1 1 -0.1 -42ZM0 -17A17 17 0 1 0 0.1 -17Z" />
      </g>
    </>
  );
}

/* The invention and its patent. */
function Patent({ t }) {
  return (
    <>
      <Bulb fill={ORANGE} />
      <Paper x={340} y={14} w={256} h={352}>
        <In at={0.2} from="translateX(-120px)">
          <g transform="translate(400 36) scale(.46)">
            <Bulb fill={ORANGE} />
          </g>
        </In>
        <TextLines x={370} y={212} widths={[196, 196, 150, 104, 88]} />
      </Paper>
      <Years x={562} y={318} at={0.7} count={20} t={t} />
    </>
  );
}

/* The name is registered, and names that are too close to it are stopped. */
function Trademark({ t }) {
  const name = t('Your Brand');
  const at = name.lastIndexOf(' ') + 3; /* inside the last word */
  /* Two letters swapped, one doubled. */
  const lookalikes = [
    name.slice(0, at) + name[at + 1] + name[at] + name.slice(at + 2),
    name + name.at(-1),
  ];
  return (
    <>
      <rect x="70" y="34" width="500" height="160" rx="14" fill={ORANGE} />
      <text x="320" y="140" fontSize={Math.min(80, 820 / name.length)}>
        {name}
      </text>
      {lookalikes.map((other, i) => {
        const x = 170 + i * 300;
        return (
          <g key={other}>
            <rect x={x - 130} y="246" width="260" height="96" rx="10" fill={GREY} />
            <text x={x} y="306" fontSize={Math.min(38, 400 / other.length)} fill="#fff">
              {other}
            </text>
            <Line at={0.6 + i * 0.2} d={`M${x - 108} 294H${x + 108}`} color={RED} width={7} />
            <Cross x={x + 126} y={250} r={28} at={0.9 + i * 0.2} />
          </g>
        );
      })}
      <Sign text="R" x={562} y={44} r={42} at={0.2} />
    </>
  );
}

/* A picture, a song and a book, each 170 by 170. */
function Work({ kind, fill }) {
  return (
    <>
      <rect width="170" height="170" rx="10" fill={fill} />
      {kind === 0 && (
        <>
          <rect x="16" y="16" width="138" height="138" rx="4" fill={PAPER} />
          <path d="M28 142L68 74L92 108L108 90L142 142Z" fill={fill} />
          <circle cx="114" cy="54" r="15" fill={fill} />
        </>
      )}
      {kind === 1 && (
        <path
          d="M66 40L128 28V106A21 18 0 1 1 114 90V58L80 65V122A21 18 0 1 1 66 106Z"
          fill={PAPER}
        />
      )}
      {kind === 2 && (
        <>
          <path d="M85 46C66 32 42 30 22 34V132C42 128 66 130 85 144C104 130 128 128 148 132V34C128 30 104 32 85 46Z" fill={PAPER} />
          <path d="M85 46V144" stroke={fill} strokeWidth="5" />
          <path d="M36 58L70 64M36 80L70 86M36 102L70 108M134 58L100 64M134 80L100 86M134 102L100 108" stroke={fill} strokeWidth="5" strokeLinecap="round" />
        </>
      )}
    </>
  );
}

/* Each work is registered and its copy is stopped. */
function Copyright() {
  return [0, 1, 2].map((kind) => {
    const x = 30 + kind * 205;
    return (
      <g key={kind}>
        <g transform={`translate(${x} 20)`}>
          <Work kind={kind} fill={ORANGE} />
        </g>
        <Sign text="C" x={x + 158} y={180} r={30} at={0.2 + kind * 0.12} />
        <g transform={`translate(${x + 25} 238) scale(.706)`}>
          <Work kind={kind} fill={GREY} />
        </g>
        <Cross x={x + 85} y={298} r={34} at={0.8 + kind * 0.12} />
      </g>
    );
  });
}

const VASE =
  'M256 40H384C384 86 362 94 362 132 362 196 444 200 444 280 444 350 390 372 386 420H254C250 372 196 350 196 280 196 200 278 196 278 132 278 94 256 86 256 40Z';

/* The shape and the pattern of a product are entered in the certificate. */
function Design({ t }) {
  const pattern = (
    <path
      d="M190 236L211 262L232 236L254 262L276 236L298 262L320 236L342 262L364 236L386 262L408 236L430 262L452 236M190 306H452M270 76H370"
      className="art-pattern"
    />
  );
  return (
    <>
      <clipPath id="art-vase">
        <path d={VASE} />
      </clipPath>
      <g transform="translate(-134 -18) scale(.9)">
        <path d={VASE} fill={ORANGE} />
        <g clipPath="url(#art-vase)">{pattern}</g>
      </g>
      <Paper x={340} y={14} w={256} h={352}>
        <TextLines x={370} y={282} widths={[196, 120, 88]} />
      </Paper>
      <g transform="translate(300 16) scale(.525)">
        <Line at={0.1} d={VASE} width={9} />
        <g clipPath="url(#art-vase)">
          <In at={0.7} from="none">
            {pattern}
          </In>
        </g>
      </g>
      <Years x={562} y={318} at={0.9} count={15} t={t} />
    </>
  );
}

/* An imaginary region, so that no real border is drawn. */
const REGION = Array.from({ length: 90 }, (_, i) => {
  const a = (i * 4 * Math.PI) / 180;
  const r = 180 + 20 * Math.sin(2 * a + 0.6) + 15 * Math.sin(3 * a + 1.4) + 6 * Math.sin(5 * a);
  return `${(r * 1.45 * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
}).join('L');
const PRODUCERS = [
  [150, 176],
  [302, 236],
  [454, 176],
];

/* One registered name, for every producer of the region. */
function Gi() {
  return (
    <>
      <path d={`M${REGION}Z`} transform="translate(322 188) scale(.92)" fill="#ffe0cc" />
      {PRODUCERS.map(([x, y], i) => (
        <g key={x}>
          <Line at={0.4 + i * 0.1} d={`M320 78Q${(x + 320) / 2} ${i === 1 ? 140 : 84} ${x} ${y - 28}`} />
          <Person x={x} y={y} fill={ORANGE} scale={0.6} />
          <path
            d="M-20 0H20L26 14C34 38 20 54 0 54S-34 38 -26 14Z"
            transform={`translate(${x + 64} ${y + 27})`}
            fill={BLUE}
          />
          <Tick x={x + 64} y={y + 56} r={17} at={0.9 + i * 0.12} />
        </g>
      ))}
      <Sign text="GI" x={320} y={62} r={48} at={0.1} />
    </>
  );
}

function Goods({ fill }) {
  return (
    <>
      <path d="M0 40L24 0H146L170 40Z" fill={fill} />
      <rect y="46" width="170" height="124" rx="6" fill={fill} />
      <circle cx="85" cy="108" r="38" fill={PAPER} />
      <text x="85" y="123" fontSize="42">
        R
      </text>
    </>
  );
}

/* The court stops the counterfeit. */
function Litigation() {
  return (
    <>
      <g transform="translate(20 100)">
        <Goods fill={ORANGE} />
      </g>
      <g transform="translate(450 100)">
        <Goods fill={GREY} />
      </g>
      <g transform="translate(-50 -24) scale(.75)">
        <rect x="372" y="336" width="168" height="26" rx="6" fill={BLUE} />
        <rect x="350" y="362" width="212" height="30" rx="8" fill={NAVY} />
        <Move at={0.2} from="rotate(32deg)" origin="100% 50%">
          <rect x="470" y="236" width="166" height="26" rx="13" fill={BLUE} />
          <rect x="414" y="176" width="84" height="146" fill={NAVY} />
          <rect x="406" y="162" width="100" height="30" rx="8" fill={NAVY} />
          <rect x="406" y="306" width="100" height="30" rx="8" fill={NAVY} />
        </Move>
      </g>
      <Cross x={535} y={208} r={62} at={0.9} />
      <Tick x={186} y={264} r={32} at={1.1} />
    </>
  );
}

/* The codes that patent offices use for countries. */
const OFFICES = [
  ['US', 28, 26],
  ['EP', 28, 178],
  ['GB', 28, 330],
  ['JP', 492, 26],
  ['AE', 492, 178],
  ['SG', 492, 330],
];

/* One Indian application is sent on and filed in each country. */
function International() {
  return (
    <g transform="translate(64 4) scale(.8)">
      {OFFICES.map(([code, x, y], i) => {
        const side = x < 320 ? 148 : 492;
        const start = x < 320 ? 232 : 408;
        const middle = (side + start) / 2;
        return (
          <g key={code}>
            <Line
              at={0.1 + i * 0.1}
              d={`M${start} 230C${middle} 230 ${middle} ${y + 52} ${side} ${y + 52}`}
              width={6}
            />
            <rect x={x} y={y} width="120" height="104" rx="10" fill={PAPER} />
            <text x={x + 60} y={y + 67} fontSize="44">
              {code}
            </text>
            <Tick x={x < 320 ? x + 8 : x + 112} y={y + 8} r={27} at={0.6 + i * 0.1} />
          </g>
        );
      })}
      <rect x="226" y="98" width="188" height="264" rx="10" fill={PAPER} />
      <path d="M226 178V108A10 10 0 0 1 236 98H404A10 10 0 0 1 414 108V178Z" fill={ORANGE} />
      <text x="320" y="157" fontSize="54">
        IN
      </text>
      <TextLines x={254} y={208} widths={[132, 132, 96, 132, 72]} />
    </g>
  );
}

const SHARES = [
  { from: 0, size: 50, x: 480, fill: ORANGE, text: INK },
  { from: 50, size: 30, x: 320, fill: NAVY, text: '#fff' },
  { from: 80, size: 20, x: 160, fill: SKY, text: INK },
];

/* Three partners, their shares and the agreements of the company. */
function Corporate() {
  const [cx, cy, r] = [320, 266, 104];
  return (
    <>
      {[
        [40, 0.8],
        [480, 1],
      ].map(([x, at]) => (
        <g key={x}>
          <path d={`M${cx} ${cy}H${x + 60}`} stroke={NAVY} strokeWidth="5" />
          <Paper x={x} y={188} w={120} h={156}>
            <TextLines x={x + 18} y={222} widths={[84, 84, 56, 70]} />
          </Paper>
          <Tick x={x + 104} y={334} r={27} at={at} />
        </g>
      ))}
      {SHARES.map(({ from, size, x, fill, text }, i) => {
        const [tx, ty] = polar(cx, cy, r * 0.62, (from + size / 2) * 3.6).split(' ');
        return (
          <g key={from}>
            <Person x={x} y={36} fill={fill} scale={0.68} />
            <In at={0.1 + i * 0.15} from="translateY(-60px)">
              <path
                d={`M${cx} ${cy}L${polar(cx, cy, r, from * 3.6)}A${r} ${r} 0 0 1 ${polar(cx, cy, r, (from + size) * 3.6)}Z`}
                fill={fill}
              />
              <text x={tx} y={Number(ty) + 9} fontSize="26" fill={text}>
                {size}%
              </text>
            </In>
          </g>
        );
      })}
    </>
  );
}

/* The papers are in order, the barrier lifts and the goods cross the border. */
function Trade() {
  return (
    <>
      <path d="M40 304H600" stroke={NAVY} strokeWidth="8" strokeLinecap="round" />
      <circle cx="104" cy="146" r="88" fill={ORANGE} />
      <text x="104" y="169" fontSize="66">
        IN
      </text>
      <circle cx="536" cy="146" r="88" fill={NAVY} />
      <path
        d="M536 58C492 96 492 196 536 234C580 196 580 96 536 58V234M448 146H624M460 102C506 116 566 116 612 102M460 190C506 176 566 176 612 190"
        className="art-meridians"
      />
      <g transform="rotate(82 404 238)">
        <Move at={0.4} from="rotate(-82deg)" origin="100% 50%">
          <rect x="258" y="229" width="148" height="18" rx="9" fill={PAPER} />
          <path d="M280 229H306V247H280ZM332 229H358V247H332Z" fill={RED} />
        </Move>
      </g>
      <rect x="394" y="222" width="20" height="82" rx="4" fill={GREY} />
      <Paper x={226} y={24} w={118} h={150}>
        <TextLines x={244} y={58} widths={[82, 82, 56, 70]} gap={22} />
      </Paper>
      <Tick x={336} y={168} r={28} at={0.1} />
      <Move at={0.8} from="translateX(-320px)">
        <rect x="500" y="236" width="68" height="64" rx="4" fill={ORANGE} />
        <rect x="526" y="236" width="16" height="64" fill={PAPER} />
      </Move>
    </>
  );
}

/* Two sides, a neutral third person and the signed settlement. */
function Arbitration() {
  return (
    <g transform="translate(58 0) scale(.82)">
      {[22, 430].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path
            d={`M12 8H176A12 12 0 0 1 188 20V84A12 12 0 0 1 176 96H${i ? 124 : 108}L${i ? 102 : 86} 120V96H12A12 12 0 0 1 0 84V20A12 12 0 0 1 12 8Z`}
            fill={PAPER}
          />
          <TextLines x={24} y={36} widths={[140, 96]} />
        </g>
      ))}
      <Person x={320} y={126} fill={NAVY} />
      <Person x={108} y={176} fill={ORANGE} />
      <Person x={532} y={176} fill={GREY} />
      <rect x="14" y="300" width="612" height="30" rx="8" fill={BLUE} />
      <path d="M70 330H104L92 440H70ZM570 330H536L548 440H570Z" fill={BLUE} />
      <In at={0.2} from="translateY(-60px)">
        <rect x="236" y="262" width="168" height="184" rx="8" fill={PAPER} stroke={NAVY} strokeWidth="4" />
        <TextLines x={260} y={290} widths={[120, 120, 84]} />
      </In>
      <Tick x={320} y={396} r={34} at={0.8} />
    </g>
  );
}

const wave = (y) => `M-160 ${y}${'q40 -26 80 0t80 0'.repeat(7)}V460H-160Z`;
const CONTAINERS = [
  [128, 212, PAPER],
  [204, 212, SKY],
  [280, 212, PAPER],
  [356, 212, ORANGE],
  [128, 172, SKY],
  [204, 172, ORANGE],
  [280, 172, PAPER],
  [204, 132, ORANGE],
  [280, 132, SKY],
];

/* The papers of a cargo ship are cleared and it sails. */
function Maritime() {
  return (
    <>
      <clipPath id="art-sea">
        <rect x="16" y="180" width="608" height="196" rx="44" />
      </clipPath>
      <g clipPath="url(#art-sea)">
        <path d={wave(286)} fill={SKY} className="art-wave art-wave-back" />
      </g>
      <Move at={0.2} from="translateX(-90px)">
        <g className="art-ship">
          <g transform="translate(64 32) scale(.78)">
            {CONTAINERS.map(([x, y, fill]) => (
              <rect key={`${x} ${y}`} x={x} y={y} width="72" height="36" rx="3" fill={fill} />
            ))}
            <path d="M448 252V120H528V252Z" fill={PAPER} />
            <path d="M436 104H540V126H436Z" fill={NAVY} />
            <path d="M460 142H516V162H460ZM460 180H476V196H460ZM484 180H500V196H484Z" fill={SKY} />
            <path d="M478 104V62H504V104Z" fill={ORANGE} />
            <path d="M64 250H576L536 372H124Z" fill={NAVY} />
            <path d="M81 302H559L552 324H88Z" fill={ORANGE} />
          </g>
        </g>
      </Move>
      <g clipPath="url(#art-sea)">
        <path d={wave(318)} fill={BLUE} className="art-wave" />
      </g>
      <Paper x={500} y={10} w={112} h={146}>
        <TextLines x={518} y={42} widths={[76, 76, 50, 64]} />
      </Paper>
      <Tick x={602} y={150} r={28} at={0.9} />
    </>
  );
}

function WebPage({ fill }) {
  return (
    <>
      <rect width="176" height="112" rx="9" fill={fill} />
      <circle cx="14" cy="12" r="3.5" fill="#fff" />
      <circle cx="26" cy="12" r="3.5" fill="#fff" />
      <path d="M9 24H167V99A4 4 0 0 1 163 103H13A4 4 0 0 1 9 99Z" fill={PAPER} />
      <path d="M28 92L68 45L92 72L110 56L148 92Z" fill={fill} />
      <circle cx="130" cy="45" r="10" fill={fill} />
    </>
  );
}

/* The copies around the original page are taken down. */
function Technology() {
  return Array.from({ length: 9 }, (_, i) => {
    const order = (i * 5) % 9;
    return (
      <g key={i} transform={`translate(${36 + (i % 3) * 196} ${10 + Math.floor(i / 3) * 126})`}>
        {i === 4 ? (
          <>
            <WebPage fill={ORANGE} />
            <Tick x={168} y={102} r={28} at={0.1} />
          </>
        ) : (
          <>
            <WebPage fill={GREY} />
            <Cross x={88} y={62} r={30} at={0.4 + order * 0.1} />
          </>
        )}
      </g>
    );
  });
}

const STRIPES = 'M24 0H62L38 40H0ZM112 0H150L126 40H88ZM200 0H238L214 40H176ZM288 0H326L302 40H264Z';

/* The rights in the music, the performance and the script are cleared for the recording. */
function Media() {
  const rights = [
    <path
      key="music"
      d="M-16 -34L26 -42V12A15 13 0 1 1 16 1V-21L-6 -17V22A15 13 0 1 1 -16 11Z"
      fill={ORANGE}
    />,
    <Person key="performer" x={0} y={-20} fill={ORANGE} scale={0.48} />,
    <g key="script" transform="translate(-85 -88)">
      <path d="M85 66C76 59 62 57 48 59V118C62 116 76 118 85 125C94 118 108 116 122 118V59C108 57 94 59 85 66Z" fill={ORANGE} />
      <path d="M85 66V125" stroke={PAPER} strokeWidth="4" />
    </g>,
  ];
  return (
    <>
      {rights.map((icon, i) => {
        const y = 70 + i * 122;
        return (
          <g key={icon.key}>
            <Line at={0.1 + i * 0.1} d={`M156 ${y}C240 ${y} 220 230 318 230`} />
            <rect x="30" y={y - 54} width="134" height="108" rx="10" fill={PAPER} />
            <g transform={`translate(94 ${y})`}>{icon}</g>
            <Tick x={162} y={y - 40} r={25} at={0.2 + i * 0.15} />
          </g>
        );
      })}
      <g transform="translate(262 22) scale(.8)">
        <rect x="60" y="150" width="360" height="280" rx="12" fill={NAVY} />
        <path transform="translate(76 154)" d={STRIPES} fill={PAPER} />
        <Move at={0.6} from="rotate(-20deg)" origin="0 100%">
          <rect x="60" y="104" width="360" height="46" rx="8" fill={NAVY} />
          <path transform="matrix(1 0 0 -1 76 147)" d={STRIPES} fill={PAPER} />
        </Move>
        <circle cx="240" cy="314" r="78" fill={PAPER} />
        <path d="M216 268V360L292 314Z" fill={ORANGE} stroke={ORANGE} strokeWidth="8" strokeLinejoin="round" />
      </g>
    </>
  );
}

const SHIRT =
  'M236 30C262 56 378 56 404 30L470 52C492 60 506 74 516 96L566 204L484 240L462 198V414Q462 430 446 430H194Q178 430 178 414V198L156 240L74 204L124 96C134 74 148 60 170 52Z';
const star = (x, y, r) =>
  `M${Array.from({ length: 10 }, (_, i) => polar(x, y, i % 2 ? r * 0.43 : r, i * 36)).join('L')}Z`;
const PENTAGON = [0, 72, 144, 216, 288];

function Football({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id="art-football">
        <circle r="46" />
      </clipPath>
      <circle r="46" fill={PAPER} />
      <g clipPath="url(#art-football)" fill={NAVY}>
        <path d={`M${PENTAGON.map((a) => polar(0, 0, 17, a)).join('L')}Z`} />
        {PENTAGON.map((a) => (
          <g key={a}>
            <path d={`M${polar(0, 0, 16, a)}L${polar(0, 0, 36, a)}`} stroke={NAVY} strokeWidth="4" />
            <path d={`M${polar(0, 0, 33, a)}L${polar(0, 0, 50, a - 24)}L${polar(0, 0, 50, a + 24)}Z`} />
          </g>
        ))}
      </g>
    </g>
  );
}

/* A sponsorship contract is signed and the sponsor goes on the player's shirt. */
function Sports() {
  return (
    <>
      <g transform="translate(-52 -6) scale(.88)">
        <path d={SHIRT} fill={ORANGE} />
        <path d="M236 30C262 56 378 56 404 30L416 34C384 74 256 74 224 34Z" fill={NAVY} />
        <text x="320" y="350" fontSize="170" fill={NAVY}>
          10
        </text>
      </g>
      <Football x={420} y={326} />
      <Paper x={440} y={14} w={176} h={252}>
        <path d={star(528, 72, 30)} fill={BLUE} />
        <TextLines x={464} y={122} widths={[128, 128, 90]} />
        <path d="M464 238H592" stroke={GREY} strokeWidth="3" />
      </Paper>
      <Line at={0.1} d="M474 230C484 196 498 196 494 222C492 236 510 200 518 214C522 226 536 204 544 218C552 228 562 216 578 218" />
      <Tick x={608} y={258} r={30} at={0.6} />
      <In at={0.9} from={STAMP}>
        <circle cx="230" cy="106" r="32" fill={PAPER} />
        <path d={star(230, 106, 25)} fill={BLUE} />
      </In>
    </>
  );
}

const DRESS =
  'M106 14H128C130 46 144 58 162 58S194 46 196 14H218V50C218 84 238 98 240 128C228 156 226 178 234 200L296 344C256 370 68 370 28 344L90 200C98 178 96 156 84 128C86 98 106 84 106 50Z';
const DOTS = (
  <pattern id="art-dots" width="36" height="36" patternUnits="userSpaceOnUse">
    <circle cx="9" cy="9" r="6" fill={PAPER} />
    <circle cx="27" cy="27" r="6" fill={PAPER} />
  </pattern>
);

/* The design, the print and the name of a dress are protected. */
function Fashion({ t }) {
  const name = t('Your Brand');
  const label = Math.min(30, 270 / name.length);
  const rows = [
    <path key="design" d={DRESS} transform="translate(-41 -44) scale(.255 .24)" className="art-shape" />,
    <g key="print">
      <rect x="-76" y="-36" width="152" height="72" rx="6" fill={ORANGE} />
      <rect x="-76" y="-36" width="152" height="72" rx="6" fill="url(#art-dots)" />
    </g>,
    <text key="name" y="10" fontSize={label}>
      {name}
    </text>,
  ];
  return (
    <>
      <defs>{DOTS}</defs>
      <path d={DRESS} fill={ORANGE} />
      <path d={DRESS} fill="url(#art-dots)" />
      <path d="M84 128C130 142 194 142 240 128L236 152C194 164 130 164 88 152Z" fill={NAVY} />
      <path d="M212 40L262 60" stroke={INK} strokeWidth="3" />
      <rect x="246" y="56" width="64" height="44" rx="5" fill={PAPER} />
      <path d="M258 72H298M258 84H284" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {rows.map((icon, i) => {
        const y = 70 + i * 122;
        return (
          <g key={icon.key}>
            <rect x="380" y={y - 52} width="220" height="104" rx="10" fill={PAPER} />
            <g transform={`translate(484 ${y})`}>{icon}</g>
            <Tick x={598} y={y - 40} r={27} at={0.2 + i * 0.25} />
          </g>
        );
      })}
    </>
  );
}

/* Two companies become one under a signed agreement. */
function Mergers() {
  return (
    <>
      <g transform="translate(64 92) scale(.8)">
        <Move at={0.2} from="translateX(-56px)">
          <path d="M80 60H320V156A40 40 0 1 1 320 204V340H80Z" fill={ORANGE} />
          <text x="190" y="238" fontSize="108">
            A
          </text>
        </Move>
        <Move at={0.2} from="translateX(56px)">
          <path d="M320 60H560V340H320V204A40 40 0 1 0 320 156Z" fill={NAVY} />
          <text x="470" y="238" fontSize="108" fill="#fff">
            B
          </text>
        </Move>
      </g>
      <Paper x={262} y={6} w={116} h={122}>
        <TextLines x={280} y={36} widths={[80, 80, 54]} gap={22} />
      </Paper>
      <Tick x={374} y={118} r={28} at={0.9} />
    </>
  );
}

const DRAWINGS = {
  patent: Patent,
  trademark: Trademark,
  copyright: Copyright,
  design: Design,
  gi: Gi,
  corporate: Corporate,
  litigation: Litigation,
  international: International,
  trade: Trade,
  arbitration: Arbitration,
  maritime: Maritime,
  technology: Technology,
  media: Media,
  sports: Sports,
  fashion: Fashion,
  mergers: Mergers,
};

/* t: translations of home.json. */
export default function PracticeArt({ area, t }) {
  const Drawing = DRAWINGS[area];

  return (
    <AnimatedArt viewBox="0 0 640 384">
      <Drawing t={t} />
    </AnimatedArt>
  );
}
