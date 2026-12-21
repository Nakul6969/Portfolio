import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              <span className="mono-label">AVAILABLE FOR OPPORTUNITIES</span>
            </div>

            <h1 className="hero-title">
              Turning data
              <br />
              into <span className="gradient-text">decisions.</span>
            </h1>

            <p className="hero-intro">
              Hey, I&apos;m Nakul Kalani — a Computer Science student passionate about Data
              Analytics, AI and Machine Learning.
            </p>

            <p className="hero-supporting">
              I enjoy transforming raw data into meaningful insights and building practical
              solutions with technology.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowRight size={17} />
              </a>
              <a href="mailto:nakuldarji95@gmail.com" className="btn btn-secondary">
                <Mail size={17} />
                <span>Get In Touch</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/nakul-kalani-a7725233b/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Nakul Kalani on LinkedIn"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowDownRight size={14} />
              </a>
              <a
                href="https://github.com/Nakul6969"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Nakul Kalani on GitHub"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowDownRight size={14} />
              </a>
            </div>
          </div>

          <div className="hero-portrait-col">
            <div className="portrait-wrapper">
              <div className="portrait-frame">
                {!imageError ? (
                  <img
                    src="/profile.jpg"
                    alt="Nakul Kalani — Data Analyst and AI/ML Enthusiast"
                    className="portrait-image"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="portrait-fallback" role="img" aria-label="Nakul Kalani portrait placeholder">
                    <div className="portrait-fallback-monogram">NK</div>
                    <p className="portrait-fallback-text">
                      NAKUL KALANI
                      <br />
                      DATA ANALYST · AI &amp; ML
                    </p>
                  </div>
                )}

                <div className="portrait-meta">
                  <span>JUNAGADH, IN</span>
                  <span>B.TECH CS</span>
                </div>
              </div>

              <div className="floating-card">
                <p>
                  Curious mind.
                  <span>Analytical approach.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <span className="scroll-line" aria-hidden="true" />
          <a href="#about" className="mono-label">
            SCROLL TO EXPLORE
          </a>
        </div>
      </div>
    </section>
  );
}
