import TechnicalWriting from './TechnicalWriting';
import { useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import './Signal.css';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const STRANDS = 46;
const MAX_TEMPERATURE = 1.5;

const SKILL_LABELS: Record<string, string> = {
  llm_ops: 'LLM operations',
  languages_tools: 'Languages and tools',
  infrastructure: 'Infrastructure',
  frontend_backend: 'Applications and data',
};

const skillLabel = (key: string) => {
  const words = key.replace(/_/g, ' ');
  return SKILL_LABELS[key] ?? words.charAt(0).toUpperCase() + words.slice(1);
};

const toUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : `https://${value}`);

/** Small seeded generator, so every drawing is stable between renders. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

const smoothstep = (value: number) => {
  const v = Math.min(1, Math.max(0, value));
  return v * v * (3 - 2 * v);
};

const random = seeded(1811);
const strands = Array.from({ length: STRANDS }, (_, i) => ({
  bias: (i / (STRANDS - 1)) * 2 - 1,
  phaseA: random() * Math.PI * 2,
  phaseB: random() * Math.PI * 2,
  freqA: 3 + random() * 4,
  freqB: 9 + random() * 9,
  speed: 0.25 + random() * 0.45,
  alpha: 0.16 + random() * 0.4,
}));

/**
 * Each strand is one possible path from the same starting point.
 * Temperature controls how far the paths diverge; the pointer gathers them.
 */
function SamplingField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<() => void>(() => {});
  const targetRef = useRef(0.7);
  const timeRef = useRef(4);
  const [temperature, setTemperature] = useState(0.7);
  const [paused, setPaused] = useState(() => window.matchMedia(REDUCED_MOTION).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setPaused(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = 0;
    let visible = true;
    let heat = targetRef.current;
    let pull = 0;
    let gradient: CanvasGradient | string = '#7dffcb';
    const pointer = { x: 0, y: 0, active: false };

    const draw = () => {
      if (!width || !height) return;
      const time = timeRef.current;
      const middle = height * 0.5;
      const step = width < 700 ? 6 : 8;
      const reach = Math.min(170, width * 0.2);

      const trace = (strand: (typeof strands)[number] | null) => {
        context.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const u = x / width;
          const carrier =
            Math.sin(u * 7 - time * 0.55) * 0.13 +
            Math.sin(u * 17 - time * 0.9) * 0.055 * Math.sin(u * Math.PI);
          let y = middle + carrier * height;
          if (strand) {
            const wander =
              Math.sin(u * strand.freqA + strand.phaseA + time * strand.speed) * 0.5 +
              Math.sin(u * strand.freqB + strand.phaseB - time * strand.speed) * 0.2;
            y += smoothstep((u - 0.04) / 0.9) * heat * (strand.bias * 0.5 + wander) * height * 0.3;
          }
          if (pull > 0.005) {
            const distance = (x - pointer.x) / reach;
            y += (pointer.y - y) * pull * 0.82 * Math.exp(-distance * distance);
          }
          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      };

      context.clearRect(0, 0, width, height);
      context.strokeStyle = gradient;
      context.lineJoin = 'round';
      context.globalCompositeOperation = 'lighter';
      context.lineWidth = 1;
      for (const strand of strands) {
        context.globalAlpha = strand.alpha;
        trace(strand);
      }
      // The most likely path, with a soft glow made from wider strokes.
      for (const [lineWidth, alpha] of [[14, 0.05], [6, 0.12], [2, 1]]) {
        context.lineWidth = lineWidth;
        context.globalAlpha = alpha;
        trace(null);
      }
      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
    };

    const tick = (now: number) => {
      const delta = previous ? Math.min(0.05, (now - previous) / 1000) : 0;
      previous = now;
      timeRef.current += delta;
      const ease = 1 - Math.exp(-delta * 6);
      heat += (targetRef.current - heat) * ease;
      pull += ((pointer.active ? 1 : 0) - pull) * ease;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!paused && visible) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const fill = context.createLinearGradient(0, 0, width, 0);
      fill.addColorStop(0, '#e6fff5');
      fill.addColorStop(0.3, '#7dffcb');
      fill.addColorStop(0.75, '#35d9a6');
      fill.addColorStop(1, '#2c7f9c');
      gradient = fill;
      draw();
    };

    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
    };
    const leave = () => {
      pointer.active = false;
    };

    redrawRef.current = () => {
      if (!paused) return;
      heat = targetRef.current;
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
    };
  }, [paused]);

  const changeTemperature = (value: number) => {
    targetRef.current = value;
    setTemperature(value);
    redrawRef.current();
  };

  return (
    <div className="field">
      <canvas ref={canvasRef} className="field-canvas" aria-hidden="true" />
      <div className="field-controls">
        <label htmlFor="signal-temperature">Temperature</label>
        <input
          id="signal-temperature"
          type="range"
          min="0"
          max={MAX_TEMPERATURE}
          step="0.1"
          value={temperature}
          aria-describedby="signal-temperature-hint"
          onChange={(event) => changeTemperature(Number(event.target.value))}
        />
        <output htmlFor="signal-temperature">{temperature.toFixed(1)}</output>
        <button type="button" onClick={() => setPaused((value) => !value)}>
          {paused ? 'Play' : 'Pause'}<span className="sr-only"> animation</span>
        </button>
        <p id="signal-temperature-hint">Low settles on one path. High explores many.</p>
      </div>
    </div>
  );
}

/** A still drawing generated from the project title, unique to each project. */
function ProjectTrace({ title }: { title: string }) {
  const paths = useMemo(() => {
    let hash = 2166136261;
    for (const character of title) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
    const next = seeded(hash);
    const frequency = 1.5 + next() * 2.5;
    const phase = next() * 6;
    const twist = 1 + next() * 2.5;
    const pinch = 0.25 + next() * 0.5;
    return Array.from({ length: 22 }, (_, line) => {
      const offset = line / 21 - 0.5;
      let path = '';
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const opening = 0.08 + Math.min(1, Math.abs(u - pinch) * 1.9);
        const y =
          120 +
          Math.sin(u * frequency * Math.PI + phase) * 38 +
          Math.sin(offset * twist * 3 + u * 5 + phase) * opening * 34 +
          offset * opening * 120;
        path += `${i ? 'L' : 'M'}${(u * 480).toFixed(1)} ${y.toFixed(1)}`;
      }
      return path;
    });
  }, [title]);

  return (
    <svg className="trace" viewBox="0 0 480 240" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((path, i) => (
        <path key={i} d={path} opacity={i === 11 ? 1 : 0.38} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export default function Signal() {
  const { profile, projects, experience, skills, education } = portfolioData;

  return (
    <div className="signal">
      <a className="skip" href="#signal-main">Skip to content</a>

      <header className="hero">
        <nav aria-label="Main">
          <p>{profile.role}, {profile.location}</p>
          <ul>
            <li><a href="#signal-work">Work</a></li>
            <li><a href="#signal-experience">Experience</a></li>
            <li><a href="#signal-skills">Skills</a></li>
            <li><a href="#signal-contact">Contact</a></li>
          </ul>
        </nav>
        <h1>{profile.name}</h1>
        <SamplingField />
        <div className="intro">
          <p>{profile.bio}</p>
          <div className="actions">
            <a className="button" href={toUrl(profile.resumeLink)} target="_blank" rel="noreferrer">
              View résumé<NewTab />
            </a>
            <a className="text-link" href={`mailto:${profile.contact.email}`}>Email me</a>
          </div>
        </div>
      </header>

      <main id="signal-main" tabIndex={-1}>
        <section id="signal-work" aria-labelledby="signal-work-title">
          <h2 id="signal-work-title">Selected work</h2>
          {projects.map((project) => {
            const [name, ...rest] = project.title.split(' — ');
            return (
              <article className="project" key={project.title}>
                <ProjectTrace title={project.title} />
                <div className="project-copy">
                  <h3>
                    {name}
                    {rest.length > 0 && <span>{rest.join(' — ')}</span>}
                  </h3>
                  <p>{project.description}</p>
                  <ul className="tech" aria-label="Technologies">
                    {project.tech.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.link && (
                    <a className="text-link" href={toUrl(project.link)} target="_blank" rel="noreferrer">
                      View project<span className="sr-only">: {name}</span><NewTab />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <section id="signal-experience" aria-labelledby="signal-experience-title">
          <h2 id="signal-experience-title">Experience</h2>
          {experience.map((job) => (
            <article className="job" key={`${job.company}-${job.role}-${job.period}`}>
              <div className="job-head">
                <h3>{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <p>{job.period}</p>
                <p>{job.location}</p>
              </div>
              <ul>
                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </article>
          ))}
          <TechnicalWriting />
        </section>

        <section id="signal-skills" aria-labelledby="signal-skills-title">
          <h2 id="signal-skills-title">Skills</h2>
          <div className="skills">
            {Object.entries(skills).map(([key, items]: [string, string[]]) => (
              <div className="skill-group" key={key}>
                <h3>{skillLabel(key)}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="education" aria-labelledby="signal-education-title">
          <h2 id="signal-education-title">Education</h2>
          <div>
            <h3>{education.institution}</h3>
            <p>{education.degree}</p>
            <p>{education.period}</p>
          </div>
        </section>
      </main>

      <footer id="signal-contact">
        <h2>Get in touch</h2>
        <a className="email" href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
        <ul>
          <li><a className="text-link" href={toUrl(profile.contact.github)} target="_blank" rel="noreferrer">GitHub<NewTab /></a></li>
          <li><a className="text-link" href={toUrl(profile.contact.linkedin)} target="_blank" rel="noreferrer">LinkedIn<NewTab /></a></li>
          <li><a className="text-link" href={toUrl(profile.resumeLink)} target="_blank" rel="noreferrer">Résumé<NewTab /></a></li>
        </ul>
      </footer>
    </div>
  );
}
