import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const NAV_ITEMS = [
  { label: 'Projects', sectionId: 'projects' },
  { label: 'About', sectionId: 'about' },
  { label: 'Tech Stack', sectionId: 'tech-stack' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Contact', sectionId: 'contact' },
];

const NavLink = ({ label, sectionId, onNavigate }) => (
  <a
    href={`#${sectionId}`}
    onClick={(e) => {
      e.preventDefault();
      onNavigate(sectionId);
    }}
    className="nav-link"
  >
    {label}
  </a>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { isDark, toggleTheme } = useTheme();

  const scrollToSection = (id) => {
    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="site-nav">
        <div className="site-nav-inner">
          <a href="/" className="nav-brand">
            <span className="nav-brand-dot" aria-hidden="true" />
            Firaol Bayisa
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.sectionId}
                label={item.label}
                sectionId={item.sectionId}
                onNavigate={scrollToSection}
              />
            ))}
          </div>

          <div className="nav-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="mobile-drawer-header">
          <span className="nav-brand">Firaol Bayisa</span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.sectionId}
            label={item.label}
            sectionId={item.sectionId}
            onNavigate={scrollToSection}
          />
        ))}
      </div>

      {isMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
