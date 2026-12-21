import { BarChart3, Cpu, Database, Terminal } from 'lucide-react';
import { skillCategories } from '../data/skills';

const SKILL_ICONS = {
  Database,
  BarChart3,
  Cpu,
  Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="mono-label">03 / MY TOOLKIT</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">expertise.</span>
          </h2>
          <p className="section-subtitle">
            Tools and technologies I use to explore data, build insights and experiment with
            intelligent applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const IconComponent = SKILL_ICONS[category.iconName] || Database;

            return (
              <article key={category.id} className="skill-card reveal">
                <div className="skill-card-header">
                  <div className="skill-card-title-group">
                    <IconComponent size={18} className="skill-icon" aria-hidden="true" />
                    <h3 className="skill-card-title">{category.title}</h3>
                  </div>
                  <span className="mono-label">{category.id}</span>
                </div>

                <ul className="skill-tags" aria-label={category.title}>
                  {category.items.map((item) => (
                    <li key={item} className="skill-tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
