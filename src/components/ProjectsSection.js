import React from 'react';
import './ProjectsSection.css';

const makeProjectImage = (title, accent) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#0d0d0d"/>
          <stop offset="0.58" stop-color="#161616"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0.92"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="800" height="420" fill="url(#g)"/>
      <circle cx="695" cy="78" r="94" fill="${accent}" opacity="0.16"/>
      <circle cx="96" cy="342" r="125" fill="#a78bfa" opacity="0.12"/>
      <path d="M88 106h624M88 164h480M88 222h360" stroke="${accent}" stroke-width="16" stroke-linecap="round" opacity="0.82" filter="url(#glow)"/>
      <rect x="88" y="278" width="240" height="52" rx="12" fill="${accent}" opacity="0.9"/>
      <text x="112" y="312" fill="#0d0d0d" font-family="monospace" font-size="28" font-weight="700">${title}</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const projects = [
  {
    title: 'DevDash',
    description: 'A real-time developer analytics dashboard built with React, live data, and clean responsive components.',
    link: 'https://github.com/Sosaxft/',
    accent: '#7fff6e',
  },
  {
    title: 'Threadline',
    description: 'A collaborative writing layout with polished cards, simple navigation, and a smooth modern interface.',
    link: 'https://github.com/Sosaxft/',
    accent: '#a78bfa',
  },
  {
    title: 'Cartex',
    description: 'A checkout flow concept focused on clean spacing, strong visual hierarchy, and quick user feedback.',
    link: 'https://github.com/Sosaxft/',
    accent: '#60a5fa',
  },
  {
    title: 'Habitstack',
    description: 'A habit tracker concept with progress visuals, simple task cards, and a mobile-friendly layout.',
    link: 'https://github.com/Sosaxft/',
    accent: '#f9a8d4',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects">
      <div className="projects__inner">
        <div className="projects__header">
          <span className="projects__label">Selected work</span>
          <h2 className="projects__title">Projects</h2>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.title} className="card" style={{ '--card-accent': project.accent }}>
              <img className="card__image" src={makeProjectImage(project.title, project.accent)} alt={`${project.title} project preview`} />
              <div className="card__content">
                <h3 className="card__title">{project.title}</h3>
                <p className="card__desc">{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="card__link">
                  See more <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
