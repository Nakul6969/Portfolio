import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './Navbar';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <BrandLogo />

        <p className="footer-copy">DESIGNED WITH PURPOSE · © 2026 NAKUL KALANI</p>

        <button type="button" className="back-to-top" onClick={scrollToTop}>
          <span>BACK TO TOP</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
