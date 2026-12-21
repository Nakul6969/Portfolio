import { ArrowUpRight, BrainCircuit, FileSearch, Github, Landmark, Sparkles, TrendingUp } from 'lucide-react';
import { projects } from '../data/projects';

const ICON_MAP = {
  Landmark,
  TrendingUp,
  BrainCircuit,
  FileSearch,
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="mono-label">02 / SELECTED WORK</span>
          <h2 className="section-title">
            Projects that
            <br />
            <span className="gradient-text">make an impact.</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects where I&apos;ve applied analytical and technical skills to
            explore data, uncover patterns and build solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const IconComponent = ICON_MAP[project.iconName] || Landmark;

            return (
              <article key={project.id} className="project-card reveal">
                <div>
                  <div className="project-card-top">
                    <span className="project-number">PROJECT {project.id}</span>
                    <div className="project-icon-box" aria-hidden="true">
                      <IconComponent size={19} strokeWidth={1.75} />
                    </div>
                  </div>

                  <p className="project-category">{project.category}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-highlight">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{project.highlight}</span>
                  </div>

                  <ul className="project-tech-list" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="project-tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-cta-wrap reveal">
          <a
            href="https://github.com/Nakul6969"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Github size={17} />
            <span>Explore All Repositories</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
