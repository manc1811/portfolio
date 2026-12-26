import type { CSSProperties } from 'react';
import { useJapanese } from '../language';
import './Denmark.css';

/* Nyhavn in summer. The flag and two of the boats sit within x 300-900, which survives the mobile crop. */
const PAPER = '#fffaf0';
const INK = '#355260';
const C = { sky: '#bfe0ea', haze: '#fdf0dc', sun: '#f8d992', water: '#8fc6d0', deep: '#6fafbf', foam: '#e2f3f0', quay: '#d8c9b4', stone: '#bfae9a', tile: '#d98d74', slate: '#7d93a0', glass: '#8fb0bb', wood: '#b07d5b', leaf: '#8db592', flag: '#d2444f' };

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

const QUAY = 384;

type House = { x: number; w: number; eaves: number; roof: number; cols: number; fill: string; door: string; tile: string; gable?: boolean };

const HOUSES: House[] = [
  { x: -20, w: 116, eaves: 196, roof: 48, cols: 3, fill: '#a9cdd6', door: '#5f8794', tile: C.tile },
  { x: 96, w: 104, eaves: 172, roof: 54, cols: 3, fill: '#f6d489', door: '#a9705a', tile: C.slate },
  { x: 200, w: 128, eaves: 206, roof: 46, cols: 4, fill: '#f0b3a0', door: '#6d8f86', tile: C.tile },
  { x: 328, w: 96, eaves: 168, roof: 60, cols: 3, fill: '#b9d8b8', door: '#5c8570', tile: C.tile, gable: true },
  { x: 424, w: 118, eaves: 190, roof: 50, cols: 3, fill: '#f3c069', door: '#8d5f52', tile: C.slate },
  { x: 542, w: 104, eaves: 166, roof: 52, cols: 3, fill: '#e8968a', door: '#4f7683', tile: C.tile },
  { x: 646, w: 126, eaves: 212, roof: 44, cols: 4, fill: '#9cc3d8', door: '#c07a62', tile: C.tile },
  { x: 772, w: 96, eaves: 184, roof: 58, cols: 3, fill: '#f9e3b0', door: '#6d8f86', tile: C.slate, gable: true },
  { x: 868, w: 116, eaves: 176, roof: 50, cols: 3, fill: '#f2b8bd', door: '#7b6b8c', tile: C.tile },
  { x: 984, w: 108, eaves: 204, roof: 46, cols: 3, fill: '#c9bfe0', door: '#5f7f94', tile: C.slate },
  { x: 1092, w: 128, eaves: 190, roof: 50, cols: 4, fill: '#f4c98f', door: '#8d5f52', tile: C.tile },
];

function Townhouse({ x, w, eaves, roof, cols, fill, door, tile, gable }: House) {
  const step = (w - 12) / cols;
  const columns = Array.from({ length: cols }, (_, i) => 6 + step * (i + .5));
  const floors = eaves < 180 ? 4 : 3;
  const rise = (QUAY - 52 - eaves) / floors;
  const tall = Math.min(30, rise - 12);
  return (
    <g transform={`translate(${x} 0)`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <path d={`M${w - 30} ${eaves - 14}v${-roof - 8}h16v${roof + 8}z`} fill={C.stone} />
      {gable
        ? <path d={`M0 ${eaves}L${w / 2} ${eaves - roof}L${w} ${eaves}z`} fill={fill} />
        : <path d={`M-1 ${eaves}L12 ${eaves - roof}H${w - 12}L${w + 1} ${eaves}z`} fill={tile} />}
      {gable && <path d={`M-2 ${eaves + 1}L${w / 2} ${eaves - roof}L${w + 2} ${eaves + 1}`} fill="none" stroke={tile} strokeWidth="7" />}
      {gable
        ? <circle cx={w / 2} cy={eaves - roof * .38} r="8" fill={C.glass} stroke={PAPER} strokeWidth="3" />
        : [w * .3, w * .68].map((cx) => (
          <g key={cx} transform={`translate(${cx} ${eaves - 6})`}>
            <path d="M-11 0V-20L0-31L11-20V0z" fill={fill} />
            <path d="M-5-3V-18H5V-3z" fill={C.glass} stroke={PAPER} />
          </g>
        ))}
      <rect y={eaves} width={w} height={QUAY - eaves} fill={fill} />
      <path d={`M0 ${eaves + 3}H${w}M0 ${QUAY - 50}H${w}`} stroke={PAPER} strokeWidth="4" />
      {Array.from({ length: floors }, (_, row) => columns.map((cx) => (
        <g key={`${row}-${cx}`} transform={`translate(${cx} ${eaves + 11 + row * rise})`} stroke={PAPER}>
          <rect x="-8" width="16" height={tall} fill={C.glass} strokeWidth="3" />
          <path d={`M0 0V${tall}M-8 ${tall * .42}H8`} strokeWidth="1.5" />
        </g>
      )))}
      <path d={`M10 ${QUAY}v-36h20v36z`} fill={door} />
      <path d={`M40 ${QUAY - 10}v-26H${w - 10}v26z`} fill={C.glass} stroke={PAPER} strokeWidth="3" />
      <path d={`M36 ${QUAY - 42}H${w - 6}l5 14H31z`} fill={door} strokeWidth="1.5" />
    </g>
  );
}

/* Hull origin is the waterline, so each boat rocks about the point where it floats. */
function Sailboat({ x, y, scale = 1, hull, sail, wait }: { x: number; y: number; scale?: number; hull: string; sail: string; wait: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="13" rx="100" ry="8" fill={C.deep} opacity=".55" />
      <g className="jy-dk-bob" style={delay(wait)} stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <path d="M-4-246L-94-30M-4-246L104-34" fill="none" strokeWidth="1.2" />
        <path d="M-7-22V-250h6V-22z" fill={C.wood} />
        <path d="M-12-54Q-34-128-10-222Q-64-140-80-54z" fill={PAPER} />
        <path d="M4-226Q58-140 82-50Q42-62 4-50z" fill={sail} />
        <path d="M4-160Q26-166 40-156M4-106Q38-114 65-100" fill="none" strokeWidth="1.2" />
        <path d="M-84-49H0" stroke={C.wood} strokeWidth="5" />
        <path d="M-50-20v-17h54l8 17z" fill={PAPER} />
        <path d="M-38-31h12v7h-12zM-18-31h12v7h-12z" fill={C.glass} strokeWidth="1.5" />
        <path d="M-98-28Q-50-16 24-20Q76-22 110-38Q100 2 72 14H-74Q-94 2-98-28z" fill={hull} />
        <path d="M-95-16Q-44-6 28-9Q74-11 104-24" fill="none" stroke={PAPER} strokeWidth="4" />
      </g>
    </g>
  );
}

function Parasol({ x, fill }: { x: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${QUAY + 4})`} stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
      <path d="M0 0V-32M-14 0v-11h28v11" fill="none" strokeWidth="2" />
      <path d="M-25-28Q-16-45 0-47Q16-45 25-28z" fill={fill} />
      <path d="M-8-28Q-7-40 0-47Q7-40 8-28z" fill={PAPER} />
    </g>
  );
}

export default function Denmark() {
  const ja = useJapanese();
  return (
    <svg className="jy-art" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label={ja
        ? '夏のコペンハーゲン、ニューハウン。運河沿いに淡い色の家々が並び、デンマーク国旗がはためくなか、ヨットが水面に揺れている'
        : 'Nyhavn in Copenhagen on a summer day, with pastel townhouses along the quay, a Danish flag flying and sailboats bobbing on the canal'}>
      <defs>
        <linearGradient id="jy-dk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={C.sky} /><stop offset="1" stopColor={C.haze} />
        </linearGradient>
        <linearGradient id="jy-dk-water" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={C.water} stopOpacity=".35" /><stop offset=".75" stopColor={C.water} />
        </linearGradient>
      </defs>
      <rect width="1200" height="400" fill="url(#jy-dk-sky)" />
      <circle cx="392" cy="78" r="38" fill={C.sun} />
      <g fill={PAPER} opacity=".9">
        <path className="jy-dk-cloud" d="M118 92q4-22 28-20q12-26 40-16q20-14 36 6q30-4 32 30z" />
        <path className="jy-dk-cloud" style={delay(-11)} d="M876 84q4-20 26-18q12-24 38-14q20-10 32 8q26-2 28 24z" />
      </g>

      {HOUSES.map((house) => <Townhouse key={house.x} {...house} />)}

      {/* Canal, tinted by the houses above it */}
      <rect y="408" width="1200" height="152" fill={C.water} />
      {HOUSES.map(({ x, w, fill }) => <rect key={x} x={x} y="408" width={w} height="130" fill={fill} opacity=".75" />)}
      <rect y="408" width="1200" height="152" fill="url(#jy-dk-water)" />

      <rect x="-5" y={QUAY} width="1210" height="26" fill={C.quay} stroke={INK} strokeWidth="2" />
      <path d="M0 395H1200" stroke={C.stone} strokeWidth="2" strokeDasharray="44 4" />
      {[[62, C.tile], [172, C.leaf], [292, C.sun], [392, C.tile], [624, C.leaf], [746, C.sun], [852, C.tile], [1066, C.leaf], [1172, C.tile]].map(([x, fill]) => (
        <Parasol key={x} x={Number(x)} fill={String(fill)} />
      ))}

      {/* Dannebrog */}
      <g transform="translate(680 42)">
        <path d="M-3 348V-10h6v358z" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <circle cy="-13" r="5" fill={C.sun} stroke={INK} strokeWidth="1.5" />
        <g className="jy-dk-flag">
          <path d="M4 0Q32-10 59 0T115 0V84Q87 94 59 84T4 84z" fill={C.flag} />
          <path d="M4 36Q32 26 59 36T115 36V48Q87 58 59 48T4 48zM40-4.5L52-2.2V81.8L40 79.5z" fill={PAPER} />
          <path d="M4 0Q32-10 59 0T115 0V84Q87 94 59 84T4 84z" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>

      <g fill="none" stroke={C.foam} strokeWidth="3" strokeLinecap="round">
        <path className="jy-dk-ripple" d="M40 436q22-7 44 0t44 0M352 430q18-6 36 0t36 0M640 440q22-7 44 0t44 0M1010 432q20-6 40 0t40 0" opacity=".75" />
        <path className="jy-dk-ripple" style={delay(-3)} d="M300 474q24-7 48 0t48 0M646 470q18-6 36 0t36 0M1090 478q22-7 44 0t44 0M20 486q18-6 36 0t36 0" opacity=".85" />
      </g>

      <Sailboat x={190} y={462} scale={.86} hull="#6f9fb0" sail="#f6d9a0" wait={-1.2} />
      <Sailboat x={1010} y={466} scale={.9} hull="#7fa98c" sail="#f4c4b4" wait={-3.8} />
      <Sailboat x={800} y={456} scale={.68} hull="#e8b96a" sail="#bcdcd8" wait={-2.6} />
      <Sailboat x={520} y={490} hull="#d9806f" sail="#f7dfae" wait={0} />

      <g fill="none" stroke={C.foam} strokeWidth="3.5" strokeLinecap="round">
        <path className="jy-dk-ripple" style={delay(-5)} d="M404 516q26-8 52 0t52 0t52 0M760 506q24-7 48 0t48 0M110 520q26-8 52 0t52 0M960 514q24-7 48 0t48 0" />
        <path className="jy-dk-ripple" style={delay(-1.5)} d="M250 544q28-8 56 0t56 0M620 540q28-8 56 0t56 0M890 546q24-7 48 0t48 0M10 548q24-7 48 0t48 0" opacity=".7" />
      </g>
    </svg>
  );
}
