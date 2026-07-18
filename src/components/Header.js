import React, { useEffect, useRef, useState } from 'react';
import './Header.css';

const socials = [
  { label: 'GitHub', href: 'https://github.com/Sosaxft/', icon: 'GH' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brian-bedoya-310284415/', icon: 'IN' },
  { label: 'Instagram', href: 'https://www.instagram.com/d3monxft', icon: 'IG' },
  { label: 'YouTube', href: 'https://www.youtube.com/@demonxft', icon: 'YT' },
  { label: 'Website', href: 'https://sosadev.net', icon: 'WEB' },
];

const navLinks = [
  { label: 'Projects', to: 'projects' },
  { label: 'Contact Me', to: 'contact' },
];

export default function Header() {
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY.current || y < 60);
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`header ${visible ? 'header--visible' : 'header--hidden'}`}>
      <div className="header__inner">
        <div className="header__socials" aria-label="Social links">
          {socials.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="header__social-link"
              aria-label={label}
              title={label}
            >
              {icon}
            </a>
          ))}
        </div>

        <button
          className="header__logo"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          &lt;portfolio /&gt;
        </button>

        <nav className="header__nav" aria-label="Page sections">
          {navLinks.map(({ label, to }) => (
            <button key={to} className="header__nav-link" type="button" onClick={() => scrollTo(to)}>
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
