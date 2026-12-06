import useTitle from '../hooks/useTitle.js';

const PROJECTS = [
  {
    name: 'SkyCast',
    icon: 'fa-cloud-sun',
    description: 'A weather forecast website showing temperature, chance of rain and wind speed.',
    tech: [],
    repo: 'https://github.com/sappyray663/Weather_app',
  },
  {
    name: 'Netflix Clone',
    icon: 'fa-film',
    description: 'A Netflix homepage clone built with HTML and CSS.',
    tech: ['HTML', 'CSS'],
    repo: 'https://github.com/sappyray663/Netflix-clone',
  },
  {
    name: 'Modern Calculator',
    icon: 'fa-calculator',
    description: 'A calculator web app built with HTML, CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/sappyray663/Modern-Calculator',
  },
  {
    name: 'This Portfolio',
    icon: 'fa-laptop-code',
    description: 'An interactive portfolio with a physics-based Journey page and a searchable "Ask Sappy" box.',
    tech: ['React', 'Vite', 'CSS'],
    repo: 'https://github.com/sappyray663/portfolio',
  },
];

function ProjectCard({ name, icon, description, tech, repo }) {
  return (
    <article className="project-card">
      <div className="project-image"><i className={`fas ${icon}`} aria-hidden="true" /></div>
      <h2 className="project-name">{name}</h2>
      <p className="project-description">{description}</p>
      {tech.length > 0 && (
        <div className="project-tech">{tech.map((t) => <span key={t}>{t}</span>)}</div>
      )}
      <a href={repo} target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub</a>
    </article>
  );
}

export default function Projects() {
  useTitle('Projects');
  return (
    <main className="page reveal">
      <div className="container">
        <h1 className="section-title">My Projects</h1>
        <div className="project-grid">
          {PROJECTS.map((p) => <ProjectCard key={p.name} {...p} />)}
        </div>
      </div>
    </main>
  );
}
