import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, ExternalLink, Send } from 'lucide-react';
import {
  SiReact, SiNextdotjs, SiTypescript, SiRedux, SiTailwindcss, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiPrisma, SiLaravel,
  SiPostgresql, SiMongodb, SiSqlite, SiRedis, SiMysql,
  SiPandas, SiNumpy, SiScikitlearn,
  SiFlutter, SiDart, SiKotlin, SiAndroidstudio,
  SiGit, SiVitest, SiPlaywright, SiJest, SiEslint, SiDocker,
} from 'react-icons/si';
import LiveDemoBox, { LiveBrowserFrame } from '../components/LiveDemoBox';
import HeroStage from '../components/HeroStage';
import TechStackItem from '../components/TechStackItem';

const EMAILJS_SERVICE_ID = 'service_mm1yf9d';
const EMAILJS_TEMPLATE_ID = 'template_04hz4ul';
const EMAILJS_PUBLIC_KEY = 'u9VICxC0HsFNVh9pC';

const ABOUT_STATS = [
  { value: 'Junior(0)', label: 'Years of experience' },
  { value: '5+', label: 'Projects completed' },
  { value: '2', label: 'Companies worked with' },
  { value: '10+', label: 'Technologies used' },
];

const SKILL_GROUPS = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'React.js',             icon: SiReact,       brand: '#61dafb' },
      { name: 'Next.js',              icon: SiNextdotjs,   brand: '#000000' },
      { name: 'TypeScript',           icon: SiTypescript,  brand: '#3178c6' },
      { name: 'Redux Toolkit',        icon: SiRedux,       brand: '#764abc' },
      { name: 'Tailwind CSS',         icon: SiTailwindcss, brand: '#06b6d4' },
      { name: 'Vanilla CSS3',         icon: SiCss3,        brand: '#264de4' },
      { name: 'HTML5',                icon: SiHtml5,       brand: '#e34f26' },
      { name: 'Canvas API',           icon: null,          brand: null },
      { name: 'Responsive Web Design',icon: null,          brand: null },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Node.js',         icon: SiNodedotjs, brand: '#5fa04e' },
      { name: 'Express.js',      icon: SiExpress,   brand: '#000000' },
      { name: 'Prisma',          icon: SiPrisma,    brand: '#0c344b' },
      { name: 'RESTful APIs',    icon: null,        brand: null },
      { name: 'Laravel',         icon: SiLaravel,   brand: '#ff2d20' },
      { name: 'MVC Architecture',icon: null,        brand: null },
    ],
  },
  {
    category: 'Database Design',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, brand: '#4169e1' },
      { name: 'MongoDB',    icon: SiMongodb,    brand: '#47a248' },
      { name: 'SQLite3',    icon: SiSqlite,     brand: '#003b57' },
      { name: 'Redis',      icon: SiRedis,      brand: '#ff4438' },
      { name: 'MySQL',      icon: SiMysql,      brand: '#4479a1' },
      { name: 'Mongoose',   icon: SiMongodb,    brand: '#47a248' },
    ],
  },
  {
    category: 'MLOps & Production',
    items: [
      { name: 'pandas',      icon: SiPandas,      brand: '#150458' },
      { name: 'NumPy',       icon: SiNumpy,       brand: '#4dabcf' },
      { name: 'scikit-learn',icon: SiScikitlearn, brand: '#f89939' },
      { name: 'XGBoost',     icon: null,          brand: null },
    ],
  },
  {
    category: 'Mobile App Development',
    items: [
      { name: 'Flutter',        icon: SiFlutter,      brand: '#54c5f8' },
      { name: 'Dart',           icon: SiDart,         brand: '#0175c2' },
      { name: 'Kotlin',         icon: SiKotlin,       brand: '#7f52ff' },
      { name: 'React Native',   icon: SiReact,        brand: '#61dafb' },
      { name: 'Android Studio', icon: SiAndroidstudio,brand: '#3ddc84' },
    ],
  },
  {
    category: 'DevOps & Testing',
    items: [
      { name: 'Git',        icon: SiGit,        brand: '#f05032' },
      { name: 'Vitest',     icon: SiVitest,     brand: '#6e9f18' },
      { name: 'Playwright', icon: SiPlaywright, brand: '#2ead33' },
      { name: 'Jest',       icon: SiJest,       brand: '#c21325' },
      { name: 'ESLint',     icon: SiEslint,     brand: '#4b32c3' },
      { name: 'Docker',     icon: SiDocker,     brand: '#2496ed' },
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: 'OSTA Internship Platform',
    category: 'Full Stack',
    featured: true,
    description:
      'End-to-end web ecosystem built for the Oromia Science and Technology Authority (OSTA). Features multi-step student application pipelines, PDF generation with digital signatures, multi-language support (English, Amharic, Afaan Oromo), and comprehensive administrative management.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://osta-gold.vercel.app/',
    githubUrl: 'https://github.com/Firaoll77/OSTA_internship.git',
  },
  {
    id: 2,
    title: 'Clinic Management System',
    category: 'Full Stack',
    featured: true,
    description:
      'A clinic management application for managing patients, appointments, clinical workflows, staff, laboratory operations, and billing.',
    tech: ['Next.js', 'Node.js', 'TypeScript', 'Prisma'],
    liveUrl: 'https://clinic-management-system-ten-delta.vercel.app/',
    githubUrl: 'https://github.com/Firaoll77/Clinic_Management-System.git',
  },
  {
    id: 3,
    title: '360 Bladez Barbershop',
    category: 'Full Stack',
    featured: true,
    description:
      'A modern barbershop appointment booking web application that allows customers to explore services and book appointments online, with administrative appointment management and payment verification.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Cloudinary'],
    liveUrl: 'https://360-bladez.vercel.app/',
  },
];

const EXPERIENCES = [
  {
    role: 'Full-Stack & Mobile App Developer',
    company: 'Freelance / Projects',
    date: '2024 – Present',
    description:
      'Build cross-platform mobile apps and web platforms using Laravel, React, Next.js, and Flutter. Manage databases and API integrations.',
  },
  {
    role: 'Machine Learning Developer (Capstone)',
    company: 'Haramaya University',
    date: '2025 – 2026',
    description:
      'Developed a multi-output regression model for weather prediction using Python, XGBoost, and scikit-learn.',
  },
  {
    role: 'Software Engineering Intern',
    company: 'Tech Internship Placement',
    date: '2024 – 2025',
    description:
      'Built responsive user interfaces, developed backend REST APIs, and managed source code workflows using Git.',
  },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Firaoll77' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/firaol-bayisa-044249316/' },
  { label: 'Telegram', href: 'https://t.me/Fira_all33' },
  { label: 'Instagram', href: 'https://instagram.com/fi_ra_all' },
];

const PublicHome = () => {
  const [expandedProject, setExpandedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendError, setSendError] = useState(null);

  useEffect(() => {
    if (!expandedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setExpandedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedProject]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSendError(null);
    setIsSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || '(No subject)',
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setSendError('Oops — something went wrong. Please try again or email firaolbayisa420@gmail.com.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      {/* HERO */}
      <HeroStage>
        <h1 className="hero-title">
          Full-stack web apps built for real operations.
        </h1>
        <p className="hero-summary">
          I build full-stack web applications, cross-platform mobile apps, and machine learning models across Next.js, React, TypeScript, Laravel, Flutter, Python, Prisma, PostgreSQL, and MongoDB.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-accent-pill">
            Explore Live Demos <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-dark-pill">
            Contact
          </a>
        </div>
      </HeroStage>

      {/* ABOUT */}
      <section id="about" className="portfolio-section">
        <div className="section-header">
          <div className="section-header-left">
            <h2 className="section-title">About my work</h2>
          </div>
          <p className="section-note">
            Clean code, fast load times, and responsive software across devices.
          </p>
        </div>

        <div className="about-card">
          <div className="about-top-grid">
            <div className="about-prose">
              <h3>Full-stack engineering across web, mobile, and ML</h3>
              <p>
                I am a full-stack developer based in Addis Ababa building websites, analytics tools, and end-to-end applications that work reliably and are intuitive to use.
              </p>
              <p>
                From database architecture with Prisma, PostgreSQL, and MongoDB to interactive interfaces in Next.js, React, and Flutter, I focus on clean code, performance, and cross-device usability.
              </p>
            </div>

            <div className="about-highlights-grid">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="about-stat-pill">
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="portfolio-section">
        <div className="section-header">
          <div className="section-header-left">
            <h2 className="section-title">Tech Stack</h2>
          </div>
          <p className="section-note">
            Technologies I use across web, mobile, data, and DevOps.
          </p>
        </div>

        <div className="tech-stack-section-card">
          <div className="skills-grid" aria-label="Technical Skills">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="skill-group-card">
                <h3 className="skill-group-title">
                  <span className="skill-group-dot" aria-hidden="true" />
                  <span>{group.category}</span>
                </h3>
                <div className="tech-stack-grid">
                  {group.items.map((item) => (
                    <TechStackItem key={item.name} name={item.name} icon={item.icon} brand={item.brand} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS LIVE SHOWCASE */}
      <section id="projects" className="portfolio-section">
        <div className="section-header">
          <div className="section-header-left">
            <h2 className="section-title">Projects</h2>
          </div>
          <p className="section-note">
            Interact with each live deployment directly inside its viewport or expand full screen.
          </p>
        </div>

        <div className="projects-showcase-list">
          {PROJECTS.map((project, index) => (
            <LiveDemoBox
              key={project.id}
              project={project}
              index={index}
              onExpand={setExpandedProject}
            />
          ))}
        </div>
      </section>

      {/* EXPERIENCE (Portfon high-contrast #000000 alternating surface) */}
      <section id="experience" className="portfolio-section">
        <div className="experience-dark-surface">
          <div className="section-header">
            <div className="section-header-left">
              <h2 className="section-title">Work & Capstone</h2>
            </div>
          </div>

          <div className="experience-list">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.role}-${exp.date}`} className="experience-row">
                <span className="experience-date">{exp.date}</span>
                <div>
                  <div className="experience-role">{exp.role}</div>
                  <div className="experience-company">{exp.company}</div>
                </div>
                <p className="experience-desc">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="portfolio-section">
        <div className="section-header">
          <div className="section-header-left">
            <h2 className="section-title">Get in touch</h2>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div>
              <p className="about-prose">
                Available for full-stack roles, freelance builds, and technical collaborations. Send a message using the form or reach out directly.
              </p>

              <div className="contact-details-list" style={{ marginTop: '24px' }}>
                <div className="contact-detail-row">
                  <span className="contact-detail-label">Email</span>
                  <a href="mailto:firaolbayisa420@gmail.com" className="contact-detail-value">
                    firaolbayisa420@gmail.com
                  </a>
                </div>
                <div className="contact-detail-row">
                  <span className="contact-detail-label">Phone</span>
                  <a href="tel:+251967710870" className="contact-detail-value">
                    +251-96-771-0870
                  </a>
                </div>
                <div className="contact-detail-row">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>

            <div className="social-links-row">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-link"
                >
                  {item.label} <ExternalLink size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-card">
            {isSubmitted ? (
              <div className="form-success">
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  type="button"
                  className="btn-dark-pill btn-compact"
                  style={{ marginTop: '16px' }}
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="form-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                {sendError && <p className="form-error">{sendError}</p>}

                <button
                  type="submit"
                  className="btn-accent-pill"
                  disabled={isSending}
                  style={{ width: '100%' }}
                >
                  {isSending ? 'Sending…' : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>© {new Date().getFullYear()} Firaol Bayisa</p>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#tech-stack">Tech Stack</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>

      {expandedProject && (
        <div
          className="demo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedProject.title} Fullscreen Live Demo`}
          onClick={() => setExpandedProject(null)}
        >
          <div className="demo-modal-content" onClick={(e) => e.stopPropagation()}>
            <LiveBrowserFrame
              title={expandedProject.title}
              liveUrl={expandedProject.liveUrl}
              isFullscreen
              onClose={() => setExpandedProject(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicHome;
