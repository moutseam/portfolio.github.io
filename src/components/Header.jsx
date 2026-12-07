import { useEffect, useState } from 'react';
import { BiMenu, BiX } from 'react-icons/bi';
import { profile } from '../data.js';
import { useActiveSection } from '../hooks.js';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
];
const IDS = [...LINKS.map((l) => l.id), 'contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav container" aria-label="Main">
        <a href="#home" className="logo" onClick={close}>
          {profile.name}<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <BiX aria-hidden="true" /> : <BiMenu aria-hidden="true" />}
        </button>

        <div className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'active' : undefined}
              aria-current={active === l.id ? 'true' : undefined}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-small" onClick={close}>Hire me</a>
        </div>
      </nav>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
