import { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const LINKS = [
  ['/', 'HOME'],
  ['/about', 'ABOUT'],
  ['/projects', 'PROJECTS'],
  ['/contact', 'CONTACT'],
];

// Show the intro loader only on the first page of a session (and not for reduced-motion users).
function shouldShowIntro() {
  try { if (sessionStorage.getItem('seen')) return false; } catch (_) {}
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Layout() {
  const [intro] = useState(shouldShowIntro);
  const [loaderDone, setLoaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    try { sessionStorage.setItem('seen', '1'); } catch (_) {}
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className={intro ? '' : 'no-loader'}>
      {intro && !loaderDone && (
        <div
          className="loader"
          aria-hidden="true"
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setLoaderDone(true); }}
        >
          <h1>The Future starts here</h1>
          <div className="floating-tech">
            <span className="tech t1">HTML</span>
            <span className="tech t2">CSS</span>
            <span className="tech t3">JavaScript</span>
            <span className="tech t4">React</span>
          </div>
        </div>
      )}

      <nav className="reveal">
        <div className="container nav-inner">
          <NavLink to="/" className="logo">Saptashwa Ray</NavLink>
          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            &#9776;
          </button>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
            {LINKS.map(([to, label]) => (
              <li key={to}><NavLink to={to} end>{label}</NavLink></li>
            ))}
          </ul>
        </div>
      </nav>

      <Outlet />
    </div>
  );
}
