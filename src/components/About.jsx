const ABOUT_STATS = [
  { value: 'B.Tech', label: 'Computer Science' },
  { value: '04+', label: 'Featured Projects' },
  { value: 'India', label: 'Gujarat' },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid reveal">
          <div>
            <span className="mono-label">01 / ABOUT ME</span>
            <h2 className="about-heading">
              Curiosity meets
              <br />
              <span className="gradient-text">analytical thinking.</span>
            </h2>
          </div>

          <div className="about-body">
            <p>
              I&apos;m currently pursuing my B.Tech in Computer Science at Parul University.
              I&apos;m interested in using data, analytical thinking and AI to solve real-world
              problems.
            </p>
            <p>
              My work combines hands-on data analysis with practical machine learning projects.
              From cleaning and exploring datasets to building dashboards and NLP models, I enjoy
              the complete process of turning a problem into a useful solution.
            </p>

            <div className="about-stats">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="stat-block">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
