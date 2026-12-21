import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Linkedin, Mail, Phone } from 'lucide-react';

const EMAIL = 'nakuldarji95@gmail.com';
const MAIL_SUBJECT = encodeURIComponent('Hello Nakul — Opportunity / Inquiry');
const MAILTO_HREF = `mailto:${EMAIL}?subject=${MAIL_SUBJECT}`;
const GMAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${MAIL_SUBJECT}`;

const CONTACT_CHANNELS = [
  {
    label: 'EMAIL',
    value: EMAIL,
    href: MAILTO_HREF,
    icon: Mail,
    external: false,
  },
  {
    label: 'PHONE',
    value: '+91 9081079495',
    href: 'tel:+919081079495',
    icon: Phone,
    external: false,
  },
  {
    label: 'LINKEDIN',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/nakul-kalani-a7725233b/',
    icon: Linkedin,
    external: true,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = MAILTO_HREF;
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-hero reveal">
          <span className="mono-label">04 / GET IN TOUCH</span>
          <h2 className="contact-heading">
            Have an opportunity
            <br />
            or an idea? <span className="gradient-text">Let&apos;s talk.</span>
          </h2>
          <p className="contact-subtitle">
            I&apos;m looking forward to connecting with people, learning from new challenges and
            contributing to meaningful projects.
          </p>

          <div className="contact-cta">
            <a
              href={GMAIL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Mail size={17} />
              <span>Open in Gmail</span>
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn btn-secondary"
              aria-label="Copy email address"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>

        <div className="contact-cards">
          {CONTACT_CHANNELS.map((channel) => {
            const IconComponent = channel.icon;

            return (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="contact-card reveal"
              >
                <div className="contact-card-top">
                  <span className="mono-label">{channel.label}</span>
                  <IconComponent size={17} aria-hidden="true" />
                </div>
                <div className="contact-card-value">{channel.value}</div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
