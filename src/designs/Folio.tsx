import { Languages } from 'lucide-react';
import { JapaneseContext, useJapanese, useLanguageSwitch } from '../language';
import { japaneseData } from '../data/japanese';
import TechnicalWriting from './TechnicalWriting';
import { useEffect, useRef } from 'react';
import Journey from './Journey';
import { PressPrint, CoastPrint } from './Prints';
import Postmark from './Postmark';
import type { CSSProperties } from 'react';
import { portfolioData, writing } from '../data/portfolioData';
import './Folio.css';
import './FolioMotion.css';

const PAPER = '#fffaf0';
const CORAL = '#eb927e';
const PERIWINKLE = '#939bc2';
const INK = '#36586a';
const BUTTER = '#ffda94';

const SKILL_LABELS: Record<string, string> = {
  llm_ops: 'Language models',
  languages_tools: 'Languages & tools',
  infrastructure: 'Infrastructure',
  frontend_backend: 'Applications & data',
};

const JAPANESE_SKILLS: Record<string, string> = {
  llm_ops: '言語モデル',
  languages_tools: '開発言語・ツール',
  infrastructure: 'インフラ',
  frontend_backend: 'アプリケーション・データ',
};

const skillLabel = (key: string) =>
  SKILL_LABELS[key] ?? key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

const toUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : `https://${value}`);
const toText = (value: string) => value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
const toRange = (value: string) => value.replace(/\s+-\s+/g, ' – ');

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

/* Plays an illustration's encore on hover, tap or keyboard focus, always letting it finish. */
function useEncore() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const project = svg.closest('.project');
    const play = () => {
      const busy = svg.getAnimations({ subtree: true }).some((a) => a.playState !== 'finished');
      if (busy || svg.classList.contains('is-encore')) return;
      svg.classList.add('is-encore');
      const encores = svg.getAnimations({ subtree: true })
        .filter((a) => a instanceof CSSAnimation && a.animationName.startsWith('folio-encore'));
      void Promise.allSettled(encores.map((a) => a.finished)).then(() => svg.classList.remove('is-encore'));
    };
    const onEnter = (event: PointerEvent) => { if (event.pointerType !== 'touch') play(); };
    const onFocus = (event: Event) => {
      if (event.target instanceof Element && event.target.matches('a:focus-visible')) play();
    };
    const replay = svg.parentElement?.querySelector('.replay');
    const replayNow = () => {
      if (svg.classList.contains('is-encore')) return;
      svg.getAnimations({ subtree: true }).forEach(animation => animation.finish());
      play();
    };
    replay?.addEventListener('click', replayNow);
    svg.addEventListener('pointerenter', onEnter);
    svg.addEventListener('click', play);
    project?.addEventListener('focusin', onFocus);
    return () => {
      replay?.removeEventListener('click', replayNow);
      svg.removeEventListener('pointerenter', onEnter);
      svg.removeEventListener('click', play);
      project?.removeEventListener('focusin', onFocus);
    };
  }, []);
  return ref;
}

/* ---------- Cover plate: the tower changes colour as it crosses the sun ---------- */

const TOWER_X = 300;
const TOWER_TOP = 130;
const TOWER_BASE = 760;
const LEVELS = 15;

const towerLevel = (i: number) => {
  const t = i / LEVELS;
  return {
    y: TOWER_TOP + (TOWER_BASE - TOWER_TOP) * Math.pow(t, 0.92),
    half: 7 + 128 * Math.pow(t, 2.1),
  };
};

const towerPoints = Array.from({ length: LEVELS + 1 }, (_, i) => towerLevel(i));

const towerLegs = [-1, 1]
  .map((side) => 'M' + towerPoints.map((p) => `${TOWER_X + side * p.half} ${p.y}`).join('L'))
  .join('');

const towerBraces = towerPoints
  .slice(1)
  .map((p, i) => {
    const q = towerPoints[i];
    return (
      `M${TOWER_X - q.half} ${q.y}L${TOWER_X + p.half} ${p.y}` +
      `M${TOWER_X + q.half} ${q.y}L${TOWER_X - p.half} ${p.y}` +
      `M${TOWER_X - p.half} ${p.y}H${TOWER_X + p.half}`
    );
  })
  .join('');

function Tower({ color }: { color: string }) {
  return (
    <g fill="none" stroke={color}>
      <path d={`M${TOWER_X} 24V132`} strokeWidth="5" />
      <path d={`M${TOWER_X} 74V132`} strokeWidth="11" />
      <path d={towerLegs} strokeWidth="8" strokeLinejoin="round" />
      <path d={towerBraces} strokeWidth="3" />
      <g fill={color} stroke="none">
        <path d="M280 268h40l5 9v17h-50v-17z" />
        <path d="M244 458h112l8 12v32H236v-32z" />
      </g>
    </g>
  );
}

const FAR_CITY = [
  [0, 610, 70], [70, 664, 46], [116, 580, 58], [174, 690, 70], [380, 672, 56],
  [436, 598, 66], [502, 650, 44], [546, 560, 94],
];

const NEAR_CITY = [
  [0, 700, 48], [48, 668, 64], [112, 732, 74], [186, 712, 40], [404, 722, 60],
  [464, 684, 52], [516, 728, 48], [564, 672, 76],
];

function CoverArt() {
  const ja = useJapanese();
  const ref = useEncore();
  return (
    <svg
      ref={ref}
      className="cover-art"
      viewBox="0 0 640 900"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={ja ? '淡い太陽を背景に東京タワーがそびえ、街を電車が走るイラスト' : 'Illustration of a lattice tower crossing a pale sun above Tokyo rooftops, with a train passing below'}
    >
      <defs>
        <linearGradient id="folio-sky" x2="0" y2="1">
          <stop stopColor="#bde5ee" />
          <stop offset=".46" stopColor="#f6d6d9" />
          <stop offset=".8" stopColor="#ffdaaa" />
        </linearGradient>
        <clipPath id="folio-sun"><circle cx="338" cy="372" r="222" /></clipPath>
      </defs>
      <rect width="640" height="900" fill="url(#folio-sky)" />
      <Tower color="#bd6470" />
      <circle className="sun" cx="338" cy="372" r="222" fill="#fff3c0" />
      <g className="sun" clipPath="url(#folio-sun)"><g className="sun-hold"><Tower color="#d97c68" /></g></g>

      {FAR_CITY.map(([x, y, w], b) => (
        <rect key={x} className="block" style={vars({ '--i': b })} x={x} y={y} width={w + 1} height={900 - y} fill={PERIWINKLE} />
      ))}
      {NEAR_CITY.map(([x, y, w], b) => (
        <g key={x} className="block" style={vars({ '--i': b + 4 })}>
          <rect x={x} y={y} width={w + 1} height={900 - y} fill="#6887a0" />
          {Array.from({ length: 6 }, (_, i) =>
            (i * 3 + b * 5) % 4 === 0 ? null : (
              <rect
                key={i}
                className="lit"
                style={vars({ '--i': (b * 7 + i * 5) % 19 })}
                x={x + 9 + (i % 2) * (w / 2 - 3)}
                y={y + 14 + Math.floor(i / 2) * 18}
                width={w / 2 - 15}
                height="6"
                fill={(i + b) % 5 === 0 ? BUTTER : PAPER}
              />
            ),
          )}
        </g>
      ))}
      <path d="M60 668v-34m14 34v-22M494 684v-40m-12 10h24M596 672v-24h22v24" stroke={INK} strokeWidth="4" fill="none" />

      <g className="cover-train">
        {[0, 1, 2, 3, 4].map((car) => (
          <g key={car} transform={`translate(${-60 + car * 158} 772)`}>
            <rect width="154" height="54" rx="5" fill={PAPER} />
            <rect y="36" width="154" height="7" fill={CORAL} />
            {[10, 60, 110].map((x) => <rect key={x} x={x} y="10" width="34" height="18" rx="2" fill={INK} />)}
            <path d="M52 6v46M102 6v46" stroke={INK} strokeWidth="1.5" />
          </g>
        ))}
      </g>
      <rect y="826" width="640" height="74" fill={INK} />
      <path d="M0 838H640" stroke={CORAL} strokeWidth="3" />
      {[40, 200, 360, 520].map((x) => (
        <path key={x} d={`M${x} 900v-26q0-18 18-18h64q18 0 18 18v26z`} fill={PERIWINKLE} />
      ))}

      <g fill="none" stroke={INK}>
        <path d="M588 900V126" strokeWidth="13" />
        <path d="M536 168H640M548 214H640" strokeWidth="7" />
        <path d="M548 168v-13m24 13v-13m36 13v-13m18 13v-13M560 214v-12m56 12v-12" strokeWidth="6" />
        <path d="M0 96Q290 268 548 156M0 128Q300 296 572 156M0 214Q300 334 560 203" strokeWidth="2.5" />
      </g>
      <rect x="598" y="244" width="34" height="60" rx="5" fill={INK} />
      {[[150, 162], [178, 173], [236, 189]].map(([x, y], i) => (
        <path key={x} className="bird" style={{ ...vars({ '--i': i }), transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y}q-3-15 8-19l9-3-3 7q3 9-5 15l-9 11z`} fill={INK} />
      ))}
    </svg>
  );
}

/* ---------- Project plates, cycled so any number of projects is illustrated ---------- */

const UMBRELLAS: [number, number, number, string, string][] = [
  [128, 120, 66, CORAL, PAPER], [330, 72, 50, PERIWINKLE, PAPER], [566, 118, 76, BUTTER, INK],
  [246, 262, 82, PAPER, INK], [448, 268, 62, CORAL, PAPER], [642, 304, 56, PERIWINKLE, PAPER],
  [92, 398, 60, PERIWINKLE, PAPER], [346, 450, 70, BUTTER, INK], [566, 450, 78, CORAL, PAPER],
];

function CrossingArt() {
  const ref = useEncore();
  return (
    <svg ref={ref} className="art art-crossing" viewBox="0 0 720 540" aria-hidden="true" focusable="false">
      <rect width="720" height="540" fill="#b1d9d2" />
      <g transform="rotate(-24 360 270)" fill={PAPER}>
        {Array.from({ length: 10 }, (_, i) => <rect key={i} className="stripe" style={vars({ '--i': i })} x={-120 + i * 98} y="-60" width="52" height="660" />)}
      </g>
      {UMBRELLAS.map(([x, y, r, fill, rib], n) => {
        const pts = Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + n * 0.31;
          return [Math.cos(a) * r, Math.sin(a) * r];
        });
        const edge = pts
          .map((p, i) => {
            const next = pts[(i + 1) % 8];
            return `Q${(p[0] + next[0]) * 0.44} ${(p[1] + next[1]) * 0.44} ${next[0]} ${next[1]}`;
          })
          .join('');
        const shape = `M${pts[0][0]} ${pts[0][1]}${edge}Z`;
        const way = n % 2 ? 1 : -1;
        return (
          <g key={n} transform={`translate(${x} ${y})`}>
            <g className="stroller" style={vars({ '--i': n, '--dx': `${way * 30}px`, '--dy': `${way * -13}px` })}>
              <g transform="translate(13 17)">
                <path className="canopy" d={shape} fill={INK} opacity=".45" />
              </g>
              <g className="canopy">
                <path d={shape} fill={fill} />
                <path d={pts.map((p) => `M0 0L${p[0]} ${p[1]}`).join('')} stroke={rib} strokeWidth="1.8" />
                <circle r="5" fill={rib} />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function RailArt() {
  const ref = useEncore();
  // x, y, and how far around the loop the station sits
  const stops = [
    [190, 150, .91], [360, 96, .05], [530, 150, .19], [576, 270, .3],
    [530, 390, .41], [360, 444, .55], [190, 390, .69], [144, 270, .8],
  ];
  return (
    <svg ref={ref} className="art art-rail" viewBox="0 0 720 540" aria-hidden="true" focusable="false">
      <rect width="720" height="540" fill="#d1ece4" />
      <g fill="none" strokeWidth="22" strokeLinejoin="round">
        <path className="line" pathLength={1} style={vars({ '--i': 0 })} d="M-20 60H100L190 150L530 390L620 480H740" stroke={PAPER} />
        <path className="line" pathLength={1} style={vars({ '--i': 1 })} d="M-20 480H100L190 390L360 270L530 150L620 60H740" stroke={INK} />
        <path className="line" pathLength={1} style={vars({ '--i': 2 })} d="M360-20V560" stroke={PAPER} />
        <path className="line" pathLength={1} style={vars({ '--i': 3 })} d="M-20 270H740" stroke={PERIWINKLE} />
        <rect className="loop" pathLength={1} x="144" y="96" width="432" height="348" rx="150" stroke={CORAL} strokeWidth="34" />
        {/* Trains: invisible at rest, seen only while they run */}
        <path className="express" pathLength={1} opacity="0" d="M-20 480H100L190 390L360 270L530 150L620 60H740" stroke={CORAL} strokeWidth="10" />
        <rect className="tour" pathLength={1} opacity="0" x="144" y="96" width="432" height="348" rx="150" stroke={PAPER} strokeWidth="14" />
      </g>
      {stops.map(([x, y, at]) => <circle key={`${x}-${y}`} className="stop" style={vars({ '--at': at })} cx={x} cy={y} r="17" fill={PAPER} stroke={INK} strokeWidth="6" />)}
      <circle className="hub" style={vars({ '--i': 0 })} cx="360" cy="270" r="50" fill={PAPER} stroke={INK} strokeWidth="9" />
      <circle className="hub" style={vars({ '--i': 1 })} cx="360" cy="270" r="24" fill={CORAL} />
      {[[54, 270], [660, 270], [54, 60], [666, 480], [54, 480], [666, 60]].map(([x, y], i) => (
        <circle key={`${x}-${y}`} className="dot" style={vars({ '--i': i })} cx={x} cy={y} r="7" fill={y === 270 || (x < 360) !== (y < 270) ? PAPER : INK} />
      ))}
    </svg>
  );
}

const SIGNS: [number, number, number, number, string, string, string][] = [
  [28, 34, 104, 292, BUTTER, INK, '珈琲店'], [148, 116, 72, 206, PAPER, INK, '書店'],
  [232, 190, 46, 130, BUTTER, INK, '花屋'], [588, 58, 104, 292, PAPER, INK, '居酒屋'],
  [500, 104, 72, 206, '#aedfd2', INK, '映画'], [442, 196, 46, 130, PAPER, INK, '寿司'],
];

function AlleyArt() {
  const ref = useEncore();
  return (
    <svg ref={ref} className="art art-alley" viewBox="0 0 720 540" aria-hidden="true" focusable="false">
      <rect width="720" height="540" fill="#9eaaca" />
      <path d="M290 0H430V350H290z" fill="#f5c8d3" />
      <circle className="moon" cx="360" cy="150" r="48" fill={PAPER} />
      <path d="M290 350H430L650 540H70z" fill={CORAL} />
      <path d="M340 380h40M318 416h84M286 456h148M244 506h232" stroke={BUTTER} strokeWidth="4" />
      <path d="M0 28L290 176M720 14L430 168M0 58L290 190" stroke="#7182a3" strokeWidth="2" />
      {SIGNS.map(([x, y, w, h, bg, fg, word], n) => {
        const chars = [...word];
        const step = (h - 18) / chars.length;
        return (
          <g key={word} className="sign" style={vars({ '--i': n })}>
            <rect x={x} y={y} width={w} height={h} fill={bg} />
            <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} fill="none" stroke={fg} strokeWidth="1.5" />
            {chars.map((c, i) => (
              <text
                key={i}
                className="glyph"
                style={vars({ '--c': i })}
                x={x + w / 2}
                y={y + 9 + step * (i + 0.5)}
                fontSize={Math.min(w * 0.64, step * 0.82)}
                fill={fg}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {c}
              </text>
            ))}
          </g>
        );
      })}
      <g className="walker">
        <g className="waddle">
          <path d="M350 446l-8 58h10l9-40 9 40h10l-8-58v-46h-22z" fill={INK} />
          <path d="M306 404q8-54 55-56q47 2 55 56q-14-9-27 0q-14-9-28 0q-14-9-28 0q-13-9-27 0z" fill={PAPER} />
        </g>
      </g>
    </svg>
  );
}

const PLATES = [CrossingArt, RailArt, AlleyArt];

function BridgeArt() {
  const left = 400;
  const right = 1040;
  const deck = 206;
  const cable = (x: number) => {
    if (x < left) return deck - 158 * Math.pow(x / left, 1.8);
    if (x > right) return deck - 158 * Math.pow((1440 - x) / 400, 1.8);
    return 184 - 136 * Math.pow((x - 720) / 320, 2);
  };
  const xs = Array.from({ length: 73 }, (_, i) => i * 20);
  return (
    <svg className="bridge" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <circle cx="720" cy="206" r="150" fill={BUTTER} />
      <rect y="206" width="1440" height="94" fill="#c6e9e5" />
      <g stroke={INK} fill="none">
        <path d={'M' + xs.map((x) => `${x} ${cable(x)}`).join('L')} strokeWidth="4" />
        <path d={xs.map((x) => `M${x} ${cable(x)}V${deck}`).join('')} strokeWidth="1.2" />
        <path d={`M0 ${deck}H1440`} strokeWidth="9" />
        {[left, right].map((x) => (
          <path key={x} d={`M${x - 16} 250V40M${x + 16} 250V40M${x - 16} 48h32M${x - 16} 104h32M${x - 16} 160h32`} strokeWidth="8" />
        ))}
      </g>
      <path d="M592 228H848M560 244H806M626 260H862M660 276H790M700 291H756" stroke={CORAL} strokeWidth="5" />
      <path d="M330 262H470M982 262H1110M80 238H250M1190 240H1390M120 280H300M1130 286H1280" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

function Heading({ id, children, ja, sign = ja }: { id: string; children: string; ja: string; sign?: string }) {
  const japanese = useJapanese();
  return (
    <header className="section-head">
      <h2 id={id}>{japanese ? ja : children}</h2>
      {!japanese && <span className="tategaki" lang="ja" aria-hidden="true">{sign}</span>}
    </header>
  );
}

export default function Folio() {
  const { ja, toggle } = useLanguageSwitch();
  const { profile, projects, experience, skills, education } = ja ? japaneseData : portfolioData;
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!main.current) return;
    if (!('IntersectionObserver' in window)) {
      main.current.querySelectorAll('.project').forEach(el => el.classList.add('is-seen'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-seen');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px 32px' });
    main.current.querySelectorAll('.project, .job, .highlights li').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const names = profile.name.trim().split(/\s+/);
  const longest = Math.max(...names.map((n) => n.length), 5);

  return (
    <JapaneseContext.Provider value={ja}>
      <div className="folio" lang={ja ? 'ja' : 'en'}>
        <a className="skip" href="#folio-main">{ja ? '本文へ移動' : 'Skip to content'}</a>

        <header className="cover">
          <div className="cover-copy">
            <div className="cover-toolbar">
              <nav aria-label={ja ? 'メインナビゲーション' : 'Main navigation'}>
                <a href="#folio-journey">{ja ? '歩み' : 'Journey'}</a>
                <a href="#folio-work">{ja ? '制作実績' : 'Projects'}</a>
                <a href="#folio-experience">{ja ? '職歴' : 'Experience'}</a>
                <a href="#folio-skills">{ja ? 'スキル' : 'Skills'}</a>
                <a href={writing.blog.url}>{ja ? 'ブログ' : 'Blog'} <span aria-hidden="true">↗</span></a>
                <a href="#folio-contact">{ja ? '連絡先' : 'Contact'}</a>
              </nav>
              <button className="language-switch" type="button" onClick={toggle} lang={ja ? 'en' : 'ja'}>
                <Languages aria-hidden="true" size={17} />
                {ja ? 'English' : '日本語'}
              </button>
            </div>
            <h1 style={{ '--len': longest } as CSSProperties}>
              {names.map((name, i) => <span key={i}>{name}{i < names.length - 1 ? ' ' : ''}</span>)}
            </h1>
            <div className="cover-intro">
              <p className="role">{profile.role}<br />{profile.location}</p>
              <div>
                <p className="bio">{profile.bio}</p>
                <a className="resume" href={profile.resumeLink} target="_blank" rel="noreferrer">{ja ? '英文レジュメを見る' : 'Read the résumé'}</a>
              </div>
            </div>
          </div>
          <div className="cover-print">
            <CoverArt />
            <button type="button" className="replay" aria-label={ja ? '東京の街並みを再生' : 'Animate Tokyo skyline'}>
              <span aria-hidden="true">↻</span> {ja ? '再生' : 'Animate'}
            </button>
          </div>
        </header>

        <main ref={main} id="folio-main" tabIndex={-1}>
          <Journey />
          <section id="folio-work" className="page" aria-labelledby="folio-work-h">
            <Heading id="folio-work-h" ja="制作実績" sign="作品">Projects</Heading>
            {projects.map((project, i) => {
              const [title, ...rest] = project.title.split(/\s+[—–]\s+/);
              const Plate = PLATES[i % PLATES.length];
              return (
                <article className="project" key={`${project.title}-${i}`}>
                  <div className="plate">
                    <Plate />
                    <button type="button" className="replay" aria-label={ja ? `${title}のイラストを再生` : `Animate illustration for ${title}`}>
                      <span aria-hidden="true">↻</span> {ja ? '再生' : 'Animate'}
                    </button>
                  </div>
                  <div className="project-copy">
                    <h3>{title}{rest.length > 0 && <span className="subtitle">{rest.join(' — ')}</span>}</h3>
                    <p>{project.description}</p>
                    <ul className="tech" aria-label={ja ? '使用技術' : 'Technologies'}>
                      {project.tech.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    {project.link && (
                      <a href={toUrl(project.link)} target="_blank" rel="noreferrer" aria-label={ja ? `プロジェクトを見る — ${title}` : `View project — ${title}`}>{ja ? 'プロジェクトを見る' : 'View project'}</a>
                    )}
                  </div>
                </article>
              );
            })}
          </section>

          <section id="folio-experience" className="page chapter" aria-labelledby="folio-experience-h">
            <Heading id="folio-experience-h" ja="職歴">Experience</Heading>
            {experience.map((job, i) => (
              <article className="job" key={portfolioData.experience[i].period}>
                <div className="job-meta">
                  <p>{toRange(job.period)}</p>
                  <p>{job.location}</p>
                  <Postmark location={portfolioData.experience[i].location} />
                </div>
                <div>
                  <h3>{job.company}<span className="subtitle">{job.role}</span></h3>
                  <ul className="highlights">
                    {job.highlights.map((h, n) => (
                      <li key={n}>
                        {job.topics?.[n] && <h4><span aria-hidden="true">0{n + 1}</span>{job.topics[n]}</h4>}
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <div className="writing-layout">
              <PressPrint />
              <TechnicalWriting />
            </div>
          </section>

          <section id="folio-skills" className="skills chapter" aria-labelledby="folio-skills-h">
            <div className="page">
              <Heading id="folio-skills-h" ja="スキル" sign="技能">Skills</Heading>
              <div className="skill-groups">
                {(Object.entries(skills) as [string, string[]][]).map(([key, items]) => (
                  <div className="skill-group" key={key}>
                    <h3>{ja ? JAPANESE_SKILLS[key] : skillLabel(key)}</h3>
                    <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="folio-education" className="page education chapter" aria-labelledby="folio-education-h">
            <Heading id="folio-education-h" ja="学歴">Education</Heading>
            <div className="school">
              <CoastPrint />
              <div>
                <h3>{education.institution}</h3>
                <p>{education.degree} · {toRange(education.period)}</p>
              </div>
            </div>
          </section>
        </main>

        <footer className="chapter" id="folio-contact" aria-labelledby="folio-contact-h">
          <div className="page">
            <Heading id="folio-contact-h" ja="連絡先">Contact</Heading>
            <a className="email" href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
            <ul className="contacts">
              <li><span>GitHub</span><a href={toUrl(profile.contact.github)} target="_blank" rel="noreferrer">{toText(profile.contact.github)}</a></li>
              <li><span>LinkedIn</span><a href={toUrl(profile.contact.linkedin)} target="_blank" rel="noreferrer">{toText(profile.contact.linkedin)}</a></li>
              <li><span>Substack</span><a href={writing.blog.url}>{writing.blog.name}</a></li>
              <li><span>{ja ? 'レジュメ' : 'Résumé'}</span><a href={profile.resumeLink} target="_blank" rel="noreferrer">{ja ? '英語版PDFを開く' : 'Open document'}</a></li>
            </ul>
          </div>
          <BridgeArt />
        </footer>
      </div>
    </JapaneseContext.Provider>
  );
}
