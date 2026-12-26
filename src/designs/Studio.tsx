import TechnicalWriting from './TechnicalWriting';
import { useRef, useState, type KeyboardEvent } from 'react';
import { portfolioData } from '../data/portfolioData';
import './Studio.css';

const toUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : `https://${value}`);
const bare = (value: string) => value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
const pad = (n: number) => String(n).padStart(2, '0');

const skillLabels: Record<string, string> = {
  llm_ops: 'LLM operations',
  languages_tools: 'Languages & tools',
  infrastructure: 'Infrastructure',
  frontend_backend: 'Applications & data',
};

/* Stable number from a project title, so each project gets its own composition. */
const seedOf = (text: string) =>
  Array.from(text).reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);

const startingTurns = (seed: number) =>
  Array.from({ length: 9 }, (_, i) => (seed >>> (i * 2)) % 4);

function Shape({ kind }: { kind: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {kind === 0 && <path d="M0 0H100A100 100 0 0 1 0 100Z" />}
      {kind === 1 && <path d="M0 100L100 0V100Z" />}
      {kind === 2 && <path d="M0 0H100A50 50 0 0 1 0 0ZM0 100A50 50 0 0 1 100 100Z" />}
      {kind === 3 && (
        <>
          <circle cx="50" cy="50" r="38" />
          <path className="studio-cut" d="M50 50V12A38 38 0 0 1 88 50Z" />
        </>
      )}
      {kind === 4 && <path d="M0 0H34V66H100V100H0Z" />}
    </svg>
  );
}

function Playboard({ title }: { title: string }) {
  const seed = seedOf(title);
  const [turns, setTurns] = useState(() => startingTurns(seed));
  const [moves, setMoves] = useState(0);

  const rotate = (index: number) => {
    setTurns((current) => current.map((turn, i) => (i === index ? turn + 1 : turn)));
    setMoves((count) => count + 1);
  };

  return (
    <div className="studio-play">
      <div className="studio-board" role="group" aria-label={`Geometric illustration for ${title}`}>
        {turns.map((turn, i) => {
          const value = (seed >>> (i * 3)) + i;
          return (
            <button
              type="button"
              key={i}
              className={`studio-tile studio-tone-${(value + (seed % 3)) % 3}`}
              onClick={() => rotate(i)}
              aria-label={`Rotate tile ${i + 1} of 9`}
            >
              <span style={{ transform: `rotate(${turn * 90}deg)` }}>
                <Shape kind={value % 5} />
              </span>
            </button>
          );
        })}
      </div>
      <div className="studio-controls">
        <p aria-live="polite">{moves ? `${moves} ${moves === 1 ? 'move' : 'moves'}` : 'Tap a tile to turn it'}</p>
        <button
          type="button"
          onClick={() => {
            setTurns((current) => current.map((turn) => turn + 1 + Math.floor(Math.random() * 3)));
            setMoves((count) => count + 1);
          }}
        >
          Shuffle
        </button>
        <button
          type="button"
          onClick={() => {
            setTurns(startingTurns(seed));
            setMoves(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function Explorer() {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = Math.min(selected, projects.length - 1);
  const project = projects[active];

  if (!project) return <p>Projects coming soon.</p>;

  const onKeyDown = (event: KeyboardEvent) => {
    const last = projects.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="studio-explorer">
      <div className="studio-tabs" role="tablist" aria-label="Choose a project">
        {projects.map((item, i) => (
          <button
            type="button"
            role="tab"
            key={item.title}
            id={`studio-tab-${i}`}
            aria-selected={i === active}
            aria-controls="studio-panel"
            tabIndex={i === active ? 0 : -1}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            onClick={() => setSelected(i)}
            onKeyDown={onKeyDown}
          >
            <span aria-hidden="true">{pad(i + 1)}</span>
            {item.title}
          </button>
        ))}
      </div>
      <div className="studio-panel" role="tabpanel" id="studio-panel" aria-labelledby={`studio-tab-${active}`}>
        <div className="studio-detail">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="studio-tags" aria-label="Technologies">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.link && (
            <a className="studio-button" href={toUrl(project.link)} target="_blank" rel="noreferrer">
              View project <span aria-hidden="true">↗</span>
              <span className="studio-sr"> {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
        <Playboard key={project.title} title={project.title} />
      </div>
    </div>
  );
}

export default function Studio() {
  const { profile, skills, experience, projects, education } = portfolioData;
  const { email, github, linkedin } = profile.contact;

  return (
    <div className="studio">
      <a className="studio-skip" href="#studio-main">Skip to content</a>
      <header className="studio-hero">
        <nav className="studio-nav" aria-label="Sections">
          <span>{profile.location}</span>
          <a href="#studio-work">Projects</a>
          <a href="#studio-experience">Experience</a>
          <a href="#studio-skills">Skills</a>
          <a href="#studio-contact">Contact</a>
        </nav>
        <h1>{profile.name}</h1>
        <div className="studio-intro">
          <p className="studio-role">{profile.role}</p>
          <div>
            <p>{profile.bio}</p>
            <a className="studio-button" href={toUrl(profile.resumeLink)} target="_blank" rel="noreferrer">
              Résumé <span aria-hidden="true">↗</span>
              <span className="studio-sr"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="studio-emblem" aria-hidden="true">
            {[0, 3, 1, 2].map((kind) => (
              <Shape key={kind} kind={kind} />
            ))}
          </div>
        </div>
      </header>

      <main id="studio-main" tabIndex={-1}>
        <section className="studio-section studio-blue" id="studio-work" aria-labelledby="studio-work-title">
          <h2 id="studio-work-title">
            Projects <span>{pad(projects.length)}</span>
          </h2>
          <Explorer />
        </section>

        <section className="studio-section" id="studio-experience" aria-labelledby="studio-experience-title">
          <h2 id="studio-experience-title">Experience</h2>
          <ol className="studio-jobs">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}-${job.period}`}>
                <div>
                  <p className="studio-period">{job.period}</p>
                  <p>{job.location}</p>
                </div>
                <div>
                  <h3>{job.company}</h3>
                  <p className="studio-job-role">{job.role}</p>
                  <ul>
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <TechnicalWriting />
        </section>

        <section className="studio-section" id="studio-skills" aria-labelledby="studio-skills-title">
          <h2 id="studio-skills-title">Skills</h2>
          <div className="studio-skills">
            {Object.entries(skills).map(([group, items]: [string, string[]]) => (
              <div key={group}>
                <h3>{skillLabels[group] ?? group.replace(/_/g, ' ')}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="studio-section studio-education" aria-labelledby="studio-education-title">
          <h2 id="studio-education-title">Education</h2>
          <div>
            <h3>{education.institution}</h3>
            <p>{education.degree}</p>
            <p className="studio-period">{education.period}</p>
          </div>
        </section>
      </main>

      <footer className="studio-section studio-blue studio-footer" id="studio-contact">
        <h2>Say hello.</h2>
        <address>
          <a href={`mailto:${email}`}><span>Email</span>{email}</a>
          <a href={toUrl(github)} target="_blank" rel="noreferrer"><span>GitHub</span>{bare(github)}</a>
          <a href={toUrl(linkedin)} target="_blank" rel="noreferrer"><span>LinkedIn</span>{bare(linkedin)}</a>
          <a href={toUrl(profile.resumeLink)} target="_blank" rel="noreferrer"><span>Résumé</span>Open document ↗</a>
        </address>
      </footer>
    </div>
  );
}
