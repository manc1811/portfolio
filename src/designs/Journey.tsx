import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useJapanese } from '../language';
import Denmark from './Denmark';
import './Journey.css';

/* Every scene shares ivory paper and ink outlines; each place has its own muted inks. */
const PAPER = '#fffaf0';
const INK = '#355260';
const ACCENT = '#256568';

const DELHI = { sky: '#ffe7cc', sun: '#ffc970', stone: '#edb98f', tower: '#d69b86', sage: '#b3cca6', shade: '#7da58f', auto: '#4f7d58', canopy: '#e8bd58', road: '#647c8a' };
const GOA = { sky: '#b5dce2', haze: '#f8e2cf', sun: '#f6cf86', far: '#b3cbc3', mid: '#8fb5a0', sea: '#8ac4c9', shallow: '#b8e0d8', sand: '#f0d9b3', dune: '#f5e4c6', wet: '#d9bb91', palm: '#5f9775', palmLight: '#7bae86', palmShade: '#47795f', trunk: '#94704f', coral: '#e39a80' };
const DUTCH = { sky: '#d9eef5', sun: '#f1d892', pink: '#e3b8ad', blue: '#a3bccc', butter: '#ebd193', mint: '#adc7a9', lilac: '#bba8c9', slate: '#4a5c6c', brick: '#bd8b7c', thatch: '#71857d', canal: '#668c9e', field: '#8fae88', stem: '#456f50' };
const HARBOUR = { sky: '#c4c9ee', city: '#889cc5', line: '#e7edff', copper: '#80c8b4', gold: '#e3b45f', flame: '#c37f38', water: '#77b5cb', stone: '#d9cfba', hull: '#ef998c' };
const TOKYO = { sky: '#ffd9d8', city: '#db9c9e', tower: '#805f80', clay: '#e59181', petal: '#fff4f4', heart: '#a05a4d', stripe: '#5d7489' };

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

function Scene({ label, labelJa, children }: { label: string; labelJa: string; children: ReactNode }) {
  const ja = useJapanese();
  return (
    <svg className="jy-art" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label={ja ? labelJa : label}>
      {children}
    </svg>
  );
}

/* ---------- Delhi: sunrise through India Gate, kites, a passing auto-rickshaw ---------- */

function Kite({ x, y, fill, wait }: { x: number; y: number; fill: string; wait: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="jy-kite" style={delay(wait)}>
        <path d="M0 34q26 90-34 170" fill="none" stroke={INK} strokeWidth="1.5" />
        <path d="M0-38L31 0L0 34L-31 0z" fill={fill} stroke={INK} strokeWidth="2" />
        <path d="M0-38V34M-31 0Q0-22 31 0" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M0 34l-9 15h18z" fill={INK} />
      </g>
    </g>
  );
}

function Delhi() {
  return (
    <Scene
      label="India Gate in Delhi in front of a rising marigold sun, with kites overhead and an auto-rickshaw driving past"
      labelJa="昇る朝日を背にしたデリーのインド門。空には凧が揚がり、手前をオートリキシャが走り抜ける"
    >
      <rect width="1200" height="560" fill={DELHI.sky} />
      <circle className="jy-sunrise" cx="600" cy="292" r="214" fill={DELHI.sun} />

      {/* Qutub Minar */}
      <g fill={DELHI.tower} stroke={INK} strokeWidth="2">
        <path d="M196 480L211 336h38l15 144zM212 328l7-92h22l7 92zM220 228l4-66h12l4 66zM224 154l3-34h6l3 34z" />
        <path d="M203 326h54v11h-54zM212 227h36v9h-36zM218 153h24v8h-24zM229 104h2v18h-2z" />
        <path d="M212 480l9-144m9 144V336m18 144l-9-144M225 328l3-92m7 92l-3-92" fill="none" strokeWidth="1.5" />
      </g>
      {/* Mughal dome */}
      <g fill={PAPER} stroke={INK} strokeWidth="2">
        <path d="M876 480V372h204v108zM916 372v-30h124v30zM926 342q-20-62 52-104q72 42 52 104z" />
        <path d="M976 206h4v36h-4zM888 372v-22q0-18 14-26q14 8 14 26v22zM1040 372v-22q0-18 14-26q14 8 14 26v22z" />
        <path d="M950 480v-52q0-24 28-40q28 16 28 40v52zM896 480v-36q0-16 14-26q14 10 14 26v36zM1032 480v-36q0-16 14-26q14 10 14 26v36z" fill={DELHI.shade} />
        <path d="M876 382h204M916 350h124" strokeWidth="2" />
      </g>
      <g fill={DELHI.sage} stroke={INK} strokeWidth="2">
        {[[300, 52], [364, 40], [412, 30], [790, 32], [838, 44], [1130, 60], [130, 46], [50, 60]].map(([x, r]) => (
          <path key={x} d={`M${x - r} 482q${-r * 0.35} ${-r} ${r * 0.45} ${-r * 1.15}q${r * 0.5} ${-r * 0.7} ${r} 0q${r * 0.95} ${r * 0.2} ${r * 0.55} ${r * 1.15}z`} />
        ))}
      </g>

      {/* India Gate */}
      <path d="M438 482V194H762V482H684V336a84 84 0 0 0-168 0V482z" fill={DELHI.stone} stroke={INK} strokeWidth="3" />
      <path d="M422 178h356v16H422zM450 140h300v38H450zM478 120h244v20H478zM520 104h160v16H520zM556 104q44-28 88 0z" fill={DELHI.stone} stroke={INK} strokeWidth="3" />
      <text x="600" y="168" fill={INK} fontSize="24" letterSpacing="10" textAnchor="middle">INDIA</text>
      <g fill="none" stroke={INK} strokeWidth="2">
        <path d="M438 204H762M438 226H762M506 482V336a94 94 0 0 1 188 0V482" />
        <path d="M454 482v-82q0-20 20-20t20 20v82M706 482v-82q0-20 20-20t20 20v82" />
        <path d="M456 262h36v84h-36zM708 262h36v84h-36zM438 362h60M702 362h60" />
      </g>
      <path d="M592 226h16l-3 28h-10z" fill={PAPER} stroke={INK} strokeWidth="1.5" />

      <rect y="480" width="1200" height="80" fill={DELHI.road} />
      <path d="M0 520H1200" stroke={DELHI.sky} strokeWidth="3" strokeDasharray="46 34" />
      <Kite x={350} y={120} fill={PAPER} wait={0} />
      <Kite x={858} y={92} fill={DELHI.auto} wait={-2.4} />

      <g className="jy-rickshaw">
        <path d="M4 42Q0 4 30 0H80q12 2 19 30h-9q-5-18-14-19H60V42z" fill={DELHI.canopy} stroke={INK} strokeWidth="2" />
        <path d="M66 60V44q0-10 9-10t9 10v16z" fill={PAPER} stroke={INK} strokeWidth="2" /><circle cx="76" cy="25" r="7" fill={DELHI.tower} stroke={INK} strokeWidth="2" />
        <path d="M82 42l14-6" stroke={INK} strokeWidth="4" />
        <path d="M2 40H62V54H86L92 28H99Q104 48 118 54Q126 58 126 68H2z" fill={DELHI.auto} stroke={INK} strokeWidth="2" />
        <path d="M2 54H60M14 12h18v18H11z" fill={INK} stroke={PAPER} strokeWidth="2.5" />
        <circle cx="117" cy="58" r="4" fill={PAPER} />
        {[26, 108].map((x) => <circle key={x} cx={x} cy="74" r="12" fill={INK} stroke={PAPER} strokeWidth="4" />)}
      </g>
    </Scene>
  );
}

/* ---------- Goa: a quiet bay in summer, with the tide lapping at a crescent of sand ---------- */

const GOA_SHORE = 'M880 316C1050 330 1030 402 810 432C570 464 270 448-80 496';

function Palm({ x, y, height, lean, size = 1, wait = 0 }: {
  x: number; y: number; height: number; lean: number; size?: number; wait?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="4" cy="1" rx="46" ry="6" fill={GOA.wet} />
      <g className="jy-palm" style={delay(wait)}>
        <path d={`M-9 2Q${-lean * 0.3} ${-height * 0.55} ${lean - 4} ${-height}h8Q${-lean * 0.3 + 14} ${-height * 0.5} 9 2z`} fill={GOA.trunk} />
        <g transform={`translate(${lean} ${-height}) scale(${size})`} stroke={GOA.palmShade} strokeWidth="1">
          {[-158, -122, -84, -48, -16, 18, 162].map((angle, i) => (
            <path key={angle} d="M0 0Q50-38 116 20Q96 11 91 24Q78 7 70 20Q58 2 49 15Q38-3 29 9Q14-2 0 0z" fill={i % 2 ? GOA.palmLight : GOA.palm}
              transform={`rotate(${angle})${Math.abs(angle) > 90 ? ' scale(1 -1)' : ''}`} />
          ))}
          <circle cx="-6" cy="7" r="7" fill={GOA.trunk} stroke="none" /><circle cx="7" cy="9" r="7" fill={GOA.trunk} stroke="none" />
        </g>
      </g>
    </g>
  );
}

function Goa() {
  return (
    <Scene
      label="A quiet beach in Goa on a summer day, with palms around a curve of warm sand, gentle waves and a small sailboat in the bay"
      labelJa="夏のゴアの静かな浜辺。弧を描く砂浜にヤシの木が並び、穏やかな波の向こうに小さなヨットが浮かぶ"
    >
      <defs>
        <linearGradient id="jy-goa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={GOA.sky} /><stop offset="1" stopColor={GOA.haze} />
        </linearGradient>
        <linearGradient id="jy-goa-sea" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={GOA.sea} /><stop offset=".75" stopColor={GOA.shallow} />
        </linearGradient>
        <linearGradient id="jy-goa-shallow" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".25" stopColor={GOA.shallow} stopOpacity="0" /><stop offset=".8" stopColor={GOA.shallow} />
        </linearGradient>
      </defs>
      <rect width="1200" height="304" fill="url(#jy-goa-sky)" />
      <g fill={GOA.sun}>
        <circle className="jy-goa-halo" cx="620" cy="178" r="124" opacity=".22" />
        <circle cx="620" cy="178" r="86" opacity=".35" />
        <circle cx="620" cy="178" r="56" />
      </g>
      <g fill={PAPER}>
        <path className="jy-goa-cloud" opacity=".8" d="M186 118q8-22 34-18q16-30 50-16q26-16 44 10q34-4 46 24z" />
        <path className="jy-goa-cloud" style={delay(-17)} opacity=".65" d="M734 92q10-18 34-14q18-24 46-10q28-10 40 10q24-2 34 14z" />
        <path className="jy-goa-cloud" style={delay(-9)} opacity=".5" d="M470 62q14-14 34-9q18-16 40-4q22-4 32 13z" />
      </g>

      {/* Headlands, paler with distance */}
      <path d="M0 304V236Q90 206 180 238Q270 246 336 278Q392 286 430 304z" fill={GOA.far} />
      <path d="M0 304V268Q74 246 148 272Q216 278 262 304z" fill={GOA.mid} />
      <path d="M720 304Q790 276 862 270Q960 226 1060 240Q1140 216 1200 222V304z" fill={GOA.far} />

      <rect y="302" width="1200" height="258" fill="url(#jy-goa-sea)" />
      <g className="jy-goa-ripple" stroke={PAPER} strokeWidth="2.5" strokeLinecap="round" opacity=".65">
        <path d="M664 318h84M676 334h52M584 368h84M612 384h42M140 330h70M330 350h48M774 336h52" />
      </g>
      <g className="jy-goa-ripple" style={delay(-6)} stroke={PAPER} strokeWidth="2" strokeLinecap="round" opacity=".45">
        <path d="M60 366h84M238 380h60M420 336h40M436 392h74M700 384h64M842 366h46M30 412h52" />
      </g>

      <g className="jy-goa-boat">
        <g transform="translate(580 338)">
          <path d="M-30 9h62" stroke={PAPER} strokeWidth="3" strokeLinecap="round" opacity=".7" />
          <g className="jy-goa-bob">
            <path d="M-2-74V-6H-36Q-10-36-2-74z" fill={PAPER} /><path d="M3-64Q26-34 28-6H3z" fill={GOA.coral} />
            <path d="M0-78V0" stroke={GOA.trunk} strokeWidth="2.5" />
            <path d="M-38-2H38Q30 10 20 10H-24Q-34 8-38-2z" fill={GOA.trunk} />
          </g>
        </g>
      </g>

      {/* The beach: dry sand, a damp edge, then the tide sliding over it */}
      <path d={`${GOA_SHORE}V570H1210V322Q1040 306 880 316z`} fill={GOA.sand} />
      <path d="M-10 540Q220 494 470 520Q760 548 1210 456V570H-10z" fill={GOA.dune} />
      <g className="jy-goa-tide">
        <path d={GOA_SHORE} fill="none" stroke={GOA.wet} strokeWidth="26" opacity=".7" />
      </g>
      <g className="jy-goa-tide jy-goa-lap">
        <path d={`${GOA_SHORE}V430C270 396 560 412 760 386C930 364 960 332 880 316z`} fill="url(#jy-goa-shallow)" />
        <path d={GOA_SHORE} fill="none" stroke={PAPER} strokeWidth="9" strokeLinecap="round" />
        <path d="M900 330C990 346 960 388 784 412C560 440 270 428-80 470" fill="none" stroke={PAPER} strokeWidth="3" strokeLinecap="round" strokeDasharray="250 70 160 90" opacity=".5" />
      </g>

      {/* Wooded point, covering the far end of the tide */}
      <path d="M826 322Q846 300 880 296Q920 268 976 276Q1040 246 1110 262Q1160 244 1210 252V334Q1110 316 1010 332Q930 338 870 331Q840 330 826 322z" fill={GOA.mid} />

      <Palm x={92} y={532} height={318} lean={48} size={1.1} wait={-3} />
      <Palm x={238} y={546} height={214} lean={-34} size={0.9} wait={-6} />
      <Palm x={338} y={530} height={312} lean={62} wait={-1} />
      <Palm x={914} y={526} height={278} lean={-46} wait={-5} />
      <Palm x={1078} y={514} height={222} lean={36} size={0.9} wait={-8} />
      <path d="M560 508l5 10l11 1l-8 8l2 11l-10-5l-10 5l2-11l-8-8l11-1z" fill={GOA.coral} />
      <path d="M690 526q2-15 14-15t14 15q-14 7-28 0zM704 511v17M697 514l3 14M711 514l-3 14" fill={PAPER} stroke={GOA.trunk} strokeWidth="1.2" />
    </Scene>
  );
}

/* ---------- Netherlands: turning sails, canal houses, tulips ---------- */

const HOUSES: [number, number, number, string, number][] = [
  [226, 74, 162, DUTCH.pink, 0], [302, 60, 196, DUTCH.blue, 1], [364, 72, 150, DUTCH.butter, 2], [438, 56, 178, PAPER, 0],
  [706, 62, 184, PAPER, 1], [770, 74, 154, DUTCH.mint, 0], [846, 58, 200, DUTCH.pink, 2], [906, 74, 160, DUTCH.blue, 1],
];

function House({ x, w, h, fill, gable }: { x: number; w: number; h: number; fill: string; gable: number }) {
  const y = 436 - h;
  const s = w / 6;
  const top = [
    `M${x} ${y}v-14h${s}v-14h${s}v-14h${2 * s}v14h${s}v14h${s}v14z`,
    `M${x} ${y}q${s * 1.4}-4 ${s * 1.7}-34q${s * 1.3}-18 ${s * 2.6} 0q${s * 0.3} 30 ${s * 1.7} 34z`,
    `M${x} ${y}L${x + w / 2} ${y - 44}L${x + w} ${y}z`,
  ][gable];
  return (
    <g fill={fill} stroke={INK} strokeWidth="2">
      <rect x={x} y={y - 0.5} width={w} height={h} />
      <path d={top} />
      <circle cx={x + w / 2} cy={y - 14} r="5" fill={DUTCH.slate} stroke="none" />
      {Array.from({ length: Math.floor((h - 50) / 36) }, (_, row) =>
        [0.16, 0.58].map((left) => (
          <path key={`${row}-${left}`} d={`M${x + w * left} ${y + 12 + row * 36}h${w * 0.26}v22h${-w * 0.26}z`} fill={DUTCH.slate} stroke="none" />
        )),
      )}
      <path d={`M${x + w / 2 - 8} 436v-32h16v32z`} fill={DUTCH.slate} stroke="none" />
    </g>
  );
}

function Tulip({ x, y, size, fill, wait }: { x: number; y: number; size: number; fill: string; wait: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="jy-tulip" style={delay(wait)}>
        <path d="M0 0V-48M0-4Q-20-14-19-36Q-3-24 0-4Q3-24 18-32Q20-12 0-4" fill={DUTCH.stem} stroke={DUTCH.stem} strokeWidth="3" />
        <path d="M-15-76L-7-66L0-80L7-66L15-76Q22-46 0-44Q-22-46-15-76z" fill={fill} stroke={INK} strokeWidth="1.8" />
      </g>
    </g>
  );
}

function Netherlands() {
  return (
    <Scene
      label="A Dutch windmill with turning sails between canal houses, with rows of tulips in front"
      labelJa="運河沿いの家々の間で羽根を回すオランダの風車。手前にはチューリップの列が広がる"
    >
      <rect width="1200" height="560" fill={DUTCH.sky} />
      <circle cx="600" cy="206" r="188" fill={DUTCH.sun} />
      <g fill={PAPER}>
        <path className="jy-cloud" d="M210 108h190q-6-24-32-20q-18-34-54-16q-30-14-46 12q-42-4-58 24z" />
        <path className="jy-cloud jy-cloud-slow" d="M850 150h180q-8-24-36-20q-16-30-50-14q-34-10-46 12q-36 0-48 22z" />
      </g>
      {HOUSES.map(([x, w, h, fill, gable]) => <House key={x} {...{ x, w, h, fill, gable }} />)}
      {[[96, 0.55], [1100, 0.7]].map(([x, s]) => (
        <g key={x} transform={`translate(${x} 436) scale(${s})`}>
          <path d="M-30 0L-18-130Q0-156 18-130L30 0z" fill={DUTCH.thatch} stroke={INK} strokeWidth="2" />
          <g transform="translate(0 -132)"><g className="jy-sails">
            <path d="M0-100V100M-100 0H100" stroke={INK} strokeWidth="12" />
          </g></g>
        </g>
      ))}

      {/* Windmill */}
      <path d="M536 436L551 338H649L664 436z" fill={DUTCH.brick} stroke={INK} strokeWidth="2" />
      <path d="M541 404H659M546 372H654" stroke={PAPER} strokeWidth="2" />
      <path d="M552 336L568 214H632L648 336z" fill={DUTCH.thatch} stroke={INK} strokeWidth="2" />
      <path d="M558 218Q600 148 642 218z" fill={DUTCH.brick} stroke={INK} strokeWidth="2" />
      <path d="M514 330H686v9H514zM514 312H686M522 312v18m26-18v18m26-18v18m26-18v18m26-18v18m26-18v18m26-18v18M526 339l24 30M674 339l-24 30" fill={INK} stroke={INK} strokeWidth="3.5" />
      <path d="M588 304v-28q0-12 12-12t12 12v28zM586 436v-38q0-14 14-14t14 14v38z" fill={PAPER} stroke={INK} strokeWidth="2" />
      <g transform="translate(600 206)">
        <g className="jy-sails">
          {[45, 135, 225, 315].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M4-44H36V-184H4z" fill={PAPER} />
              <path d="M4-44H36V-184H4M4-64H36M4-84H36M4-104H36M4-124H36M4-144H36M4-164H36M20-44V-184" fill="none" stroke={INK} strokeWidth="2.5" />
              <path d="M0 0V-190" stroke={INK} strokeWidth="8" />
            </g>
          ))}
          <circle r="13" fill={PAPER} stroke={INK} strokeWidth="6" />
        </g>
      </g>

      <rect y="435" width="1200" height="125" fill={DUTCH.canal} />
      <g className="jy-ripple" stroke={PAPER} strokeWidth="3">
        <path d="M60 456h130M250 470h90M392 452h120M560 466h150M752 454h80M880 470h130M1050 454h100" />
      </g>
      <rect y="492" width="1200" height="68" fill={DUTCH.field} />
      {Array.from({ length: 25 }, (_, i) => (
        <Tulip key={i} x={i * 50 + 4} y={530} size={0.82} fill={[DUTCH.butter, PAPER][i % 2]} wait={-i * 0.18} />
      ))}
      {Array.from({ length: 20 }, (_, i) => (
        <Tulip key={i} x={i * 64 - 8} y={568} size={1.15} fill={[DUTCH.pink, PAPER, DUTCH.lilac, DUTCH.butter][i % 4]} wait={-i * 0.24} />
      ))}
    </Scene>
  );
}

/* ---------- US: Liberty by night ---------- */

const SKYLINE: [number, number, number][] = [
  [0, 330, 70], [76, 260, 58], [140, 366, 74], [220, 290, 62], [288, 344, 50], [420, 318, 50], [476, 372, 60],
  [664, 356, 56], [726, 300, 54], [866, 338, 60], [932, 268, 62], [1000, 356, 74], [1080, 300, 58], [1144, 350, 60],
];

function UnitedStates() {
  return (
    <Scene
      label="The Statue of Liberty in front of a pale moon, with a lit torch, the New York skyline and a ferry crossing the harbour"
      labelJa="淡い月を背に、灯のともるたいまつを掲げる自由の女神。ニューヨークの街並みを背景に、フェリーが港を横切る"
    >
      <rect width="1200" height="560" fill={HARBOUR.sky} />
      {[[70, 70], [170, 150], [290, 60], [370, 130], [830, 62], [910, 140], [1020, 80], [1130, 170]].map(([x, y], i) => (
        <path className="jy-star" key={x} d={`M${x} ${y - 9}l2.5 6.5l6.5 2.5l-6.5 2.5l-2.5 6.5l-2.5-6.5l-6.5-2.5l6.5-2.5z`} fill={PAPER} style={delay(-i * 0.6)} />
      ))}
      <circle cx="600" cy="236" r="206" fill={PAPER} />

      <g fill={HARBOUR.city}>
        {SKYLINE.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={500 - y} />)}
        {/* Empire State and Chrysler */}
        <path d="M344 500V280h10v-52h12v-34h10v-22h5v-52h4v52h5v22h10v34h12v52h10v220z" />
        <path d="M784 500V252h12q2-68 25-104l2-46l2 46q23 36 25 104h12v248z" />
      </g>
      <g fill="none" stroke={HARBOUR.line} strokeWidth="2.5">
        <path d="M802 250q21-46 42 0M806 224q17-42 34 0M811 196q12-34 24 0" />
      </g>
      {[...SKYLINE, [354, 290, 58], [790, 262, 66]].flatMap(([x, y, w], b) =>
        Array.from({ length: Math.floor(w / 17) * 5 }, (_, i) => {
          const cols = Math.floor(w / 17);
          return (i * 7 + b * 3) % 5 < 2 ? null : (
            <rect className="jy-window" key={`${x}-${i}`} x={x + 8 + (i % cols) * 16} y={y + 14 + Math.floor(i / cols) * 24}
              width="7" height="11" fill={(i + b) % 4 ? PAPER : HARBOUR.gold} style={delay(-((i * 5 + b * 3) % 13) * 0.5)} />
          );
        }),
      )}

      {/* Torch light */}
      <g transform="translate(545 70)">
        <g className="jy-torch">
          <path d={Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return `M${Math.cos(a) * 30} ${Math.sin(a) * 30}L${Math.cos(a) * (i % 2 ? 44 : 56)} ${Math.sin(a) * (i % 2 ? 44 : 56)}`;
          }).join('')} stroke={HARBOUR.flame} strokeWidth="5" strokeLinecap="round" />
        </g>
        <path className="jy-flame" d="M2-26Q22-4 12 14H-12Q-22-2-6-12Q0-16 2-26z" fill={HARBOUR.gold} stroke={INK} strokeWidth="2" />
      </g>

      {/* Statue */}
      <g fill={HARBOUR.copper} stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M530 84h30l-5 9h-20zM540 93h10v28h-10z" />
        <path d="M574 250L541 184Q533 154 537 116H553Q555 150 566 170L598 216z" />
        <path d="M548 424Q540 344 555 284Q558 236 580 216Q600 206 622 214Q646 232 648 284Q662 350 654 424z" />
        <path d="M592 190h17v32h-17zM582 172q0-20 18-20t18 20q0 28-18 34q-18-6-18-34z" />
        <path d="M580 162q20-16 40 0l2 13q-22-13-44 0z" />
        <path d={[-168, -142, -116, -90, -64, -38, -12].map((deg) => {
          const a = (deg / 180) * Math.PI;
          const at = (r: number, o: number) => `${600 + Math.cos(a + o) * r} ${164 + Math.sin(a + o) * r}`;
          return `M${at(20, -0.13)}L${at(49, 0)}L${at(20, 0.13)}z`;
        }).join('')} />
        <path d="M620 218Q666 236 661 292L640 304Q638 262 612 248z" />
      </g>
      <path d="M632 238l32-8l13 66l-32 8z" fill={INK} />
      <path d="M640 250l19-5M643 262l19-5M646 274l19-5" stroke={PAPER} strokeWidth="2" />
      <path d="M661 282q-12 4-22 16l-24 6q10-20 30-28z" fill={HARBOUR.copper} stroke={INK} strokeWidth="1.5" />
      <g fill="none" stroke={PAPER} strokeWidth="2.6" strokeLinecap="round">
        <path d="M582 226Q606 282 640 312M574 246Q590 304 646 342M564 272Q572 330 648 376" />
        <path d="M562 316Q556 366 560 420M576 342Q572 384 576 420M594 358Q592 390 594 420M612 370V420M630 378Q634 400 633 420" />
        <path d="M547 126Q546 158 566 190M592 176h5m7 0h5M597 192q4 3 8 0M582 176q18-10 36 0" />
      </g>
      <rect y="500" width="1200" height="60" fill={HARBOUR.water} />
      <path d="M534 424H668v13H534zM546 437H656L668 508H534zM470 508H732L752 530H450z" fill={HARBOUR.stone} stroke={INK} strokeWidth="2" />
      <path d="M560 508v-46h20v46m10 0v-46h22v46m10 0v-46h20v46M534 437H668" fill={HARBOUR.city} stroke={INK} strokeWidth="2" />

      <g className="jy-ripple" stroke={HARBOUR.line} strokeWidth="2.5">
        <path d="M30 520h100M190 538h140M370 520h60M500 546h120M680 540h90M800 518h110M950 540h120M1100 520h70" />
      </g>
      <g className="jy-ferry">
        <path d="M0 34H176L158 58H18z" fill={HARBOUR.hull} stroke={INK} strokeWidth="2" /><path d="M22 14H150V34H22zM46-2H122V14H46z" fill={PAPER} stroke={INK} strokeWidth="2" />
        <path d="M32 20h16v8H32zM56 20h16v8H56zM80 20h16v8H80zM104 20h16v8h-16zM128 20h14v8h-14z" fill={INK} />
        <path d="M72-22h22v20H72z" fill={HARBOUR.hull} stroke={INK} strokeWidth="2" />
      </g>
    </Scene>
  );
}

/* ---------- Tokyo: pagoda, Skytree, blossom and an arriving train ---------- */

const skytree = Array.from({ length: 13 }, (_, i) => ({ y: 200 + i * 24, half: 9 + i * 2.3 }));

function Blossom({ x, y, r, turn = 0 }: { x: number; y: number; r: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r / 20})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0C-14-6-12-18-4-21L0-17L4-21C12-18 14-6 0 0z" fill={TOKYO.petal} transform={`rotate(${a})`} />
      ))}
      <circle r="4" fill={TOKYO.heart} />
    </g>
  );
}

function Tokyo() {
  return (
    <Scene
      label="A five-storey pagoda in front of a pale sun in Tokyo, with Skytree behind, falling cherry blossom and a train arriving"
      labelJa="淡い太陽を背にした東京の五重塔。奥にスカイツリーがそびえ、桜の花びらが舞うなか列車が到着する"
    >
      <rect width="1200" height="560" fill={TOKYO.sky} />
      <circle cx="600" cy="252" r="218" fill={PAPER} />
      <g fill={TOKYO.city}>
        {[[0, 380, 80], [80, 340, 60], [140, 400, 90], [230, 356, 66], [296, 404, 90], [386, 372, 60], [744, 392, 60],
          [880, 360, 72], [952, 404, 80], [1032, 344, 64], [1096, 390, 104]].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w + 1} height={560 - y} />
        ))}
      </g>
      {/* Skytree */}
      <g transform="translate(846 0)" stroke={TOKYO.tower} fill="none">
        <path d={[-1, 1].map((s) => 'M' + skytree.map((p) => `${s * p.half} ${p.y}`).join('L')).join('')} strokeWidth="4" />
        <path d={skytree.slice(1).map((p, i) => {
          const q = skytree[i];
          return `M${-q.half} ${q.y}L${p.half} ${p.y}M${q.half} ${q.y}L${-p.half} ${p.y}`;
        }).join('')} strokeWidth="1.8" />
        <path d="M0 34V110" strokeWidth="4" /><path d="M0 84V200" strokeWidth="10" />
        <path d="M-22 186H22L15 206H-15zM-15 138H15L10 153H-10z" fill={TOKYO.tower} stroke="none" />
      </g>

      {/* Pagoda, drawn from the ground up so each roof overhangs the storey below */}
      <path d="M598 40h4v106h-4z" fill={INK} />
      {[64, 76, 88, 100, 112].map((y, i) => <rect key={y} x={592 - i} y={y} width={16 + i * 2} height="5" rx="2" fill={INK} />)}
      <circle cx="600" cy="42" r="6" fill={INK} />
      {[4, 3, 2, 1, 0].map((i) => {
        const y = 140 + i * 68;
        const w = 104 + i * 15;
        const b = w * 0.5;
        return (
          <g key={i}>
            <rect x={600 - b} y={y + 28} width={b * 2} height="44" fill={TOKYO.clay} />
            <path d={`M${600 - b} ${y + 50}h${b * 2}M${600 - b} ${y + 70}h${b * 2}` + [-1, -0.5, 0.5, 1].map((k) => `M${600 + k * (b - 2)} ${y + 28}v44`).join('')} stroke={INK} strokeWidth="4" />
            <path d={`M${600 - b * 0.38} ${y + 70}v-28h${b * 0.76}v28z`} fill={PAPER} stroke={INK} strokeWidth="2.5" />
            <path d={`M${600 - w} ${y + 20}Q${600 - w * 0.58} ${y + 20} ${600 - w * 0.36} ${y - 6}H${600 + w * 0.36}Q${600 + w * 0.58} ${y + 20} ${600 + w} ${y + 20}L${600 + w - 7} ${y + 32}H${600 - w + 7}z`} fill={INK} />
            <path d={`M${600 - w + 14} ${y + 27}H${600 + w - 14}`} stroke={TOKYO.petal} strokeWidth="2.5" strokeDasharray="4 6" />
          </g>
        );
      })}

      <path d="M0 482H1200V560H0z" fill={INK} />
      <g className="jy-shinkansen">
        <path d="M-1200 456H700Q764 458 812 494Q826 508 802 516H-1200z" fill={PAPER} />
        <path d="M-1200 494H812Q822 506 802 516H-1200z" fill={TOKYO.stripe} /><path d="M-1200 489H804" stroke={INK} strokeWidth="2" />
        <path d="M712 464q38 4 62 21h-50q-12-4-12-21z" fill={INK} />
        {Array.from({ length: 34 }, (_, i) => i % 8 === 7
          ? <path key={i} d={`M${664 - i * 48} 460v52`} stroke={INK} strokeWidth="3" />
          : <rect key={i} x={650 - i * 48} y="466" width="28" height="15" rx="4" fill={INK} />)}
      </g>
      <path d="M0 524H1200" stroke={TOKYO.petal} strokeWidth="3" /><path d="M0 535H1200" stroke={TOKYO.petal} strokeWidth="8" strokeDasharray="8 20" />

      <path d="M140-10Q240 70 346 66Q404 62 452 98Q398 82 350 84Q300 90 262 80Q290 112 332 134Q268 116 232 72Q166 48 112-10z" fill={INK} />
      {[[250, 62, 20], [296, 84, 24], [336, 58, 22], [376, 78, 25], [414, 72, 18], [450, 98, 20], [318, 126, 21], [206, 44, 23], [342, 142, 14], [280, 48, 14]].map(([x, y, r], i) => (
        <Blossom key={x} x={x} y={y} r={r} turn={i * 25} />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <path className="jy-petal" key={i} d={`M${(i * 173) % 1180} ${40 + (i * 97) % 380}q11-11 19 0q-7 11-19 0z`}
          fill={i % 3 ? TOKYO.petal : TOKYO.heart} stroke={TOKYO.heart} strokeWidth="1" style={delay(-i * 0.83)} />
      ))}
    </Scene>
  );
}

/* ---------- Route ----------
   Solid line: places reached in person. Dashed line: work done remotely. The two meet in Tokyo. */

interface Stop {
  id: string; name: string; ja: string; x: number; y: number;
  kind: string; title: string; text: string; remote?: boolean; Art: () => ReactNode;
}

const STOPS: Stop[] = [
  { id: 'delhi', name: 'Delhi', ja: 'デリー', x: 9, y: 68, kind: 'In person', title: 'First stop, Delhi', text: 'I left Delhi for college on the west coast of India. Next stop, Goa.', Art: Delhi },
  { id: 'goa', name: 'Goa', ja: 'ゴア', x: 27, y: 68, kind: 'In person', title: 'Where I found my way to AI', text: 'Between classes at IIT Goa, I taught myself machine learning and started writing about it.', Art: Goa },
  { id: 'netherlands', name: 'Netherlands', ja: 'オランダ', x: 39, y: 30, remote: true, kind: 'Remote', title: 'Internship at CrawlQ.ai', text: 'I worked remotely with the Dutch team at CrawlQ.ai, using image generators to create ads for different brands.', Art: Netherlands },
  { id: 'us', name: 'US', ja: 'アメリカ', x: 61, y: 30, remote: true, kind: 'Remote', title: 'Writing for MarkTechPost', text: 'I wrote freelance articles for MarkTechPost about machine learning, from tree boosting to voice synthesis.', Art: UnitedStates },
  { id: 'denmark', name: 'Denmark', ja: 'デンマーク', x: 80, y: 30, remote: true, kind: 'Remote', title: 'Technical writing at 2021.AI', text: 'From May 2023 to January 2024, I worked remotely as a freelance technical writer for the Danish team at 2021.AI.', Art: Denmark },
  { id: 'tokyo', name: 'Tokyo', ja: '東京', x: 91, y: 68, kind: 'Remote, then in person', title: 'Otsuka Shokai', text: 'My first project was a sales chatbot during a remote research internship. I moved to Tokyo and joined Otsuka Shokai full time in October 2023.', Art: Tokyo },
];

type StopCopy = Pick<Stop, 'name' | 'kind' | 'title' | 'text'>;

/** Names double as map labels, so they stay short enough for a 320px screen. */
const JAPANESE: Record<string, StopCopy> = {
  delhi: { name: 'デリー', kind: '現地', title: '旅の始まり、デリー', text: '大学進学を機にデリーを離れ、インド西海岸へ。次の停車駅はゴアです。' },
  goa: { name: 'ゴア', kind: '現地', title: 'AIと出会った場所', text: 'インド工科大学ゴア校（IIT Goa）で学ぶかたわら、機械学習を独学し、記事を書き始めました。' },
  netherlands: { name: 'オランダ', kind: 'リモート', title: 'CrawlQ.aiでのインターンシップ', text: 'オランダのCrawlQ.aiのチームにリモートで参加し、画像生成AIを使ってさまざまなブランドの広告を制作しました。' },
  us: { name: '米国', kind: 'リモート', title: 'MarkTechPostでの執筆', text: 'フリーランスとしてMarkTechPostに寄稿し、ツリーブースティングから音声合成まで、機械学習に関する記事を執筆しました。' },
  denmark: { name: 'デンマーク', kind: 'リモート', title: '2021.AIでのテクニカルライティング', text: '2023年5月から2024年1月まで、フリーランスのテクニカルライターとして、デンマークの2021.AIのチームとリモートで仕事をしました。' },
  tokyo: { name: '東京', kind: 'リモートから現地へ', title: '大塚商会', text: '最初に手がけたのは、リモートでの研究インターンシップ中に取り組んだ営業向けチャットボットです。その後東京へ移り、2023年10月に大塚商会へ正社員として入社しました。' },
};

const LAST = STOPS.length - 1;
const REMOTE_LINE = STOPS.slice(1);
/** Where the message marker sits on the remote line; it waits at Goa until needed. */
const remoteIndex = (stop: number) => Math.max(0, stop - 1);

export default function Journey() {
  const ja = useJapanese();
  const copy = (stop: Stop): StopCopy => (ja ? JAPANESE[stop.id] : stop);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(section, { amount: 0.1 });
  const reduced = useReducedMotion();
  const [route, setRoute] = useState({ at: 0, from: 0 });
  const [riding, setRiding] = useState(false);
  const [paused, setPaused] = useState(false);
  const { at, from } = route;
  const current = STOPS[at];

  const go = (next: number) => setRoute((r) => (r.at === next ? r : { at: next, from: r.at }));

  useEffect(() => {
    if (!riding || !inView) return;
    const timer = window.setTimeout(() => {
      setRoute((r) => ({ at: Math.min(r.at + 1, LAST), from: r.at }));
      if (at + 1 >= LAST) setRiding(false);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [riding, inView, at]);

  const pick = (next: number) => { setRiding(false); go(next); };

  const onKeyDown = (event: KeyboardEvent) => {
    const next = {
      ArrowRight: (at + 1) % STOPS.length, ArrowDown: (at + 1) % STOPS.length,
      ArrowLeft: (at + LAST) % STOPS.length, ArrowUp: (at + LAST) % STOPS.length,
      Home: 0, End: LAST,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  const ride = () => {
    if (riding) return setRiding(false);
    setPaused(false);
    go(at === LAST ? 0 : at + 1);
    setRiding(at + 1 !== LAST);
  };

  // Follow every bend between the two stops instead of cutting across the map.
  const a = remoteIndex(from);
  const b = remoteIndex(at);
  const bends = Array.from({ length: Math.abs(b - a) }, (_, i) => REMOTE_LINE[a + Math.sign(b - a) * (i + 1)]);
  const path = bends.length ? bends : [REMOTE_LINE[b]];
  const trainStop = current.remote ? STOPS[1] : current;

  return (
    <section
      ref={section}
      id="folio-journey"
      className="page journey"
      lang={ja ? 'ja' : 'en'}
      aria-labelledby="folio-journey-h"
      data-live={inView && !paused}
      data-back={at < from}
    >
      <header className="section-head">
        <h2 id="folio-journey-h">{ja ? '旅路' : 'Journey'}</h2>
        {!ja && <span className="tategaki" lang="ja" aria-hidden="true">旅路</span>}
      </header>

      <div className="jy-bar">
        <ul className="jy-key" aria-label={ja ? '路線図の凡例' : 'Map key'}>
          <li><i aria-hidden="true" />{ja ? '現地で過ごした場所' : 'I went there'}</li>
          <li><i className="jy-dash" aria-hidden="true" />{ja ? 'リモートで働いた場所' : 'I worked remotely'}</li>
        </ul>
        <div className="jy-controls">
          <button type="button" onClick={ride}>
            {riding ? (ja ? '途中で止まる' : 'Stop the ride')
              : at === LAST ? (ja ? 'もう一度乗る' : 'Ride again')
                : (ja ? '電車で巡る' : 'Ride the line')}
          </button>
          {!reduced && (
            <button type="button" onClick={() => { setPaused(!paused); setRiding(false); }}>
              {paused ? (ja ? '動きを再開' : 'Resume motion') : (ja ? '動きを止める' : 'Pause motion')}
            </button>
          )}
        </div>
      </div>

      <div className="jy-map" role="tablist" aria-label={ja ? '旅路の停車駅' : 'Stops on my journey'} onKeyDown={onKeyDown}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className={current.remote || at === LAST ? 'jy-remote is-busy' : 'jy-remote'} d={`M${REMOTE_LINE.map((s) => `${s.x} ${s.y}`).join('L')}`} />
          <path className="jy-main" d={`M${STOPS[0].x} ${STOPS[0].y}H${STOPS[LAST].x}`} />
        </svg>
        {STOPS.map((stop, i) => (
          <button
            key={stop.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`jy-tab-${stop.id}`}
            aria-controls={`jy-panel-${stop.id}`}
            aria-selected={i === at}
            aria-label={ja ? `${copy(stop).name}、${copy(stop).kind}` : `${stop.name}, ${stop.kind.toLowerCase()}`}
            tabIndex={i === at ? 0 : -1}
            className={stop.remote ? 'jy-stop jy-stop-remote' : 'jy-stop'}
            style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
            onClick={() => pick(i)}
          >
            <span className="jy-dot" /><span className="jy-name">{copy(stop).name}</span>
          </button>
        ))}
        <span className="jy-train" aria-hidden="true" style={{ left: `${trainStop.x}%`, top: `${trainStop.y}%` }}>
          <svg viewBox="0 0 76 30">
            <path d="M3 3H48Q64 4 74 19Q76 25 70 25H3z" fill={ACCENT} />
            <path d="M8 8h9v7H8zM21 8h9v7h-9zM34 8h9v7h-9zM48 8q10 1 15 8H48z" fill={PAPER} />
            <path d="M3 20h71" stroke={PAPER} strokeWidth="1.5" />
          </svg>
        </span>
        <motion.span
          className="jy-message"
          aria-hidden="true"
          initial={false}
          animate={{
            left: [null, ...path.map((s) => `${s.x}%`)],
            top: [null, ...path.map((s) => `${s.y}%`)],
            opacity: current.remote ? 1 : 0,
          }}
          transition={reduced ? { duration: 0 } : {
            duration: 0.45 + path.length * 0.4,
            ease: 'easeInOut',
            opacity: { duration: 0.25, delay: current.remote ? 0 : path.length * 0.4 },
          }}
        >
          <svg viewBox="0 0 24 24"><path d="M3 11L21 3L14 21L11 14z" fill={PAPER} /><path d="M11 14L21 3" stroke={ACCENT} strokeWidth="1.5" /></svg>
        </motion.span>
      </div>

      <div className="jy-stage">
        {STOPS.map((stop, i) => (
          <div
            key={stop.id}
            role="tabpanel"
            id={`jy-panel-${stop.id}`}
            aria-labelledby={`jy-tab-${stop.id}`}
            aria-hidden={i !== at}
            tabIndex={i === at ? 0 : -1}
            className={i === at ? 'jy-panel is-on' : 'jy-panel'}
          >
            <div className="jy-window-frame">
              <stop.Art />
            </div>
            {!ja && <span className={`jy-sign jy-sign-${stop.id}`} lang="ja" aria-hidden="true">{stop.ja}</span>}
            <div className="jy-copy">
              <h3>{copy(stop).name}<span className="subtitle">{copy(stop).kind}</span></h3>
              <div>
                <p className="jy-title">{copy(stop).title}</p>
                <p>{copy(stop).text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
