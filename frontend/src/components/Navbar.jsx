import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Terminal, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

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

  const NavLink = ({ label, sectionId }) => (
    <a
      href={`#${sectionId}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(sectionId);
      }}
      style={{
        color: 'var(--dark-gray)',
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color 0.3s',
      }}
      className="nav-hover-link"
    >
      {label}
    </a>
  );

  return (
    <>
      <nav className="glass-nav">
        <a href="/" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <Terminal size={24} style={{ color: 'var(--primary-blue)' }} />
          <span><strong>Firaol.B</strong></span>
        </a>

        <div className="nav-center-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <NavLink label="About"      sectionId="about"      />
          <NavLink label="Skills"     sectionId="skills"     />
          <NavLink label="Projects"   sectionId="projects"   />
          <NavLink label="Experience" sectionId="experience" />
          <NavLink label="Contact"    sectionId="contact"    />
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            onClick={toggleTheme}
            style={{
              background: 'var(--medium-gray)',
              border: '1px solid var(--border-gray)',
              borderRadius: '8px',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
              color: 'var(--black)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--border-gray)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'var(--medium-gray)';
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="btn-grad" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
            Hire Me
          </a>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--black)',
            }}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-content">
          <NavLink label="About"      sectionId="about"      />
          <NavLink label="Skills"     sectionId="skills"     />
          <NavLink label="Projects"   sectionId="projects"   />
          <NavLink label="Experience" sectionId="experience" />
          <NavLink label="Contact"    sectionId="contact"    />
        </div>
      </div>

      {/* Overlay */}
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
