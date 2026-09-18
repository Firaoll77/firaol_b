import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import SkeletonLoader from '../components/SkeletonLoader';
import TechStackItem from '../components/TechStackItem';

import {
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Code2,
  Server,
  Database,
  Cpu,
  Smartphone,
  Send,
  Terminal,
  ArrowRight,
  TestTube2
} from 'lucide-react';

const GithubIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const TelegramIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const InstagramIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const EMAILJS_SERVICE_ID = 'service_mm1yf9d';
const EMAILJS_TEMPLATE_ID = 'template_04hz4ul';
const EMAILJS_PUBLIC_KEY = 'u9VICxC0HsFNVh9pC';

const PublicHome = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendError, setSendError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setSendError('Oops — something went wrong. Please try again or email me directly.');
    } finally {
      setIsSending(false);
    }
  };

  const skills = [
    {
      category: "Frontend Development",
      icon: <Code2 size={20} color="var(--primary-blue)" />,
      items: [
        { name: "React.js", icon: "devicon-react-original colored" },
        { name: "Next.js", icon: "devicon-nextjs-plain" },
        { name: "TypeScript", icon: "devicon-typescript-plain colored" },
        { name: "Redux Toolkit", icon: "devicon-redux-original colored" },
        { name: "Vanilla CSS3", icon: "devicon-css3-plain colored" },
        { name: "HTML5", icon: "devicon-html5-plain colored" },
        { name: "Canvas API", icon: "devicon-javascript-plain colored" },
        { name: "Responsive Web Design", icon: "devicon-chrome-plain colored" }
      ]
    },
    {
      category: "Backend Development",
      icon: <Server size={20} color="var(--primary-blue)" />,
      items: [
        { name: "Node.js", icon: "devicon-nodejs-plain colored" },
        { name: "Express.js", icon: "devicon-express-original" },
        { name: "RESTful APIs", icon: "devicon-fastapi-plain colored" },
        { name: "Laravel", icon: "devicon-laravel-original colored" },
        { name: "MVC Architecture", icon: "devicon-codeigniter-plain colored" }
      ]
    },
    {
      category: "Database Design",
      icon: <Database size={20} color="var(--primary-blue)" />,
      items: [
        { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
        { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
        { name: "SQLite3", icon: "devicon-sqlite-plain colored" },
        { name: "Redis", icon: "devicon-redis-plain colored" },
        { name: "MySQL", icon: "devicon-mysql-plain colored" },
        { name: "Mongoose", icon: "devicon-mongodb-plain colored" }
      ]
    },
    {
      category: "MLOps & Production",
      icon: <Cpu size={20} color="var(--danger-red)" />,
      items: [
        { name: "pandas", icon: "devicon-pandas-plain colored" },
        { name: "Numpy", icon: "devicon-numpy-plain colored" },
        { name: "scikit-learn", icon: "devicon-python-plain colored" },
        { name: "XGBoost", icon: "devicon-python-plain colored" }
      ]
    },
    {
      category: "Mobile App Development",
      icon: <Smartphone size={20} color="var(--primary-blue)" />,
      items: [
        { name: "Flutter", icon: "devicon-flutter-plain colored" },
        { name: "Dart", icon: "devicon-dart-plain colored" },
        { name: "Kotlin", icon: "devicon-kotlin-plain colored" },
        { name: "React Native", icon: "devicon-react-original colored" },
        { name: "Android Studio", icon: "devicon-androidstudio-plain colored" }
      ]
    },
    {
      category: "DevOps & Testing",
      icon: <TestTube2 size={20} color="var(--primary-blue)" />,
      items: [
        { name: "Git", icon: "devicon-git-plain colored" },
        { name: "Vitest", icon: "devicon-vitejs-plain colored" },
        { name: "Playwright", icon: "devicon-playwright-plain colored" },
        { name: "Jest", icon: "devicon-jest-plain colored" },
        { name: "ESLint", icon: "devicon-eslint-plain colored" },
        { name: "Docker", icon: "devicon-docker-plain colored" }
      ]
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Clinic Management System",
      category: "Full-Stack",
      description: "Comprehensive clinic management system with patient registration, appointment scheduling, medical records management, and billing features. Built with modern web technologies for efficient healthcare administration.",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
      link: "https://github.com/Firaoll77/Clinic_Management-System.git"
    },
    {
      id: 2,
      title: "Regional Weather Prediction System",
      category: "Machine Learning",
      description: "Full-stack ML platform forecasting regional weather for East Hararghe woredas. Combines an integrated Random Forest model with real-time Open-Meteo data, role-based dashboards (Farmers, Officials), and automated API endpoints.",
      tech: ["Next.js", "FastAPI", "Python", "scikit-learn", "Supabase", "Tailwind CSS"],
      link: "https://github.com/Firaoll77/Eastern-Hararghe_Weather_prediction.git"
    },
    {
      id: 3,
      title: "Internship Application & Matching Platform",
      category: "Full-Stack",
      description: "End-to-end web ecosystem built for the Oromia Science and Technology Authority (OSTA). Features multi-step student application pipelines, PDF generation with digital signatures, multi-language support (English, Amharic, Afaan Oromo), and comprehensive administrative management.",
      tech: ["Next.js", "Express.js", "MongoDB", "Node.js", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/Firaoll77/OSTA_internship.git"
   },
    {
      id: 4,
      title: "Automated Telegram Daily Bible Verse sending bot",
      category: "Backend / Automation",
      description: "Built and deployed a responsive Telegram bot utilizing webhooks, secure API routing, and custom command handlers to deliver automated data services and interactive user experiences.",
      tech: ["Python", "REST APIs", "Git", "Flask"],
      link: "https://github.com/Firaoll77/Daily_bible_verse.git"
    }
  ];

  const experiences = [
    {
      role: "Full-Stack & Mobile app Developer",
      company: "Freelance / Projects",
      date: "2024 - Present",
      description: "Build cross-platform mobile apps and web platforms using Laravel, React, and Flutter. Manage databases and API integrations."
    },
    {
      role: "Machine Learning Developer (Capstone)",
      company: "Haramaya University",
      date: "2025 - 2026",
      description: "Developed a multi-output regression model for weather prediction using Python, XGBoost, and scikit-learn."
    },
    {
      role: "Software Engineering Intern",
      company: "Tech Internship Placement",
      date: "2024 - 2025",
      description: "Built responsive user interfaces, developed backend REST APIs, and managed source code workflows using Git."
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  if (isLoading) {
    return <SkeletonLoader />;
  }

  return (
    <div>
      {/* HERO SECTION */}
      <section className="grid-2 portfolio-section" style={{ minHeight: '90vh', alignItems: 'center' }}>
        <div className="hero-content animate-fade-in">
          <div style={{ background: 'var(--medium-gray)', padding: '0.5rem 1rem', borderRadius: '30px', border: '1px solid var(--primary-blue)', color: 'var(--primary-blue)', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
            <Terminal size={16} /> Open to Work
          </div>
          <h1 style={{ fontSize: '3.8rem', lineHeight: '1.1', marginBottom: '1.5rem', fontWeight: 800 }}>
            Hi, I'm <span style={{ color: 'var(--primary-blue)' }}>Firaol Bayisa</span>
          </h1>

          <p style={{ color: 'var(--dark-gray)', fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '520px', marginBottom: '2.5rem' }}>
            I build full-stack web applications, cross-platform mobile apps, and machine learning models. I work with Laravel, Flutter, React, and Python to create functional software solutions.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#projects" className="btn-grad" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0', padding: '0.75rem 1.5rem' }}>
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-grad" style={{ margin: '0', padding: '0.75rem 1.5rem' }}>
              Contact Me
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="avatar-blob-wrapper">
            <div className="avatar-blob-ring"></div>
            <div className="avatar-img-container">
              <img src="/cr.png" alt="Firaol Bayisa" className="avatar-img" />
            </div>
          </div>
        </div>

      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="portfolio-section">
        <h2 className="section-title">About Me</h2>
        <div className="glass-panel" style={{ padding: '3.5rem', marginTop: '1rem' }}>
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--black)' }}>
                About my work
              </h3>
              <p style={{ color: 'var(--dark-gray)', lineHeight: '1.7', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                I am a full-stack developer. I build websites and applications that work well and are easy to use. I have worked on analytics tools
              </p>
              <p style={{ color: 'var(--dark-gray)', lineHeight: '1.7', fontSize: '1.05rem' }}>
                I focus on writing clean code, making sites load fast, and ensuring they work on all devices.
              </p>
            </div>

            {/* Stats Block */}
            <div className="stats-grid">
              <div className="glass-panel stat-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--border-gray)' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--black)', marginBottom: '0.25rem' }}>Junior(0)</h4>
                <p style={{ color: 'var(--dark-gray)', fontSize: '0.9rem' }}>Years of experience</p>
              </div>
              <div className="glass-panel stat-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--border-gray)' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--black)', marginBottom: '0.25rem' }}>5+</h4>
                <p style={{ color: 'var(--dark-gray)', fontSize: '0.9rem' }}>Projects completed</p>
              </div>
              <div className="glass-panel stat-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--border-gray)' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--black)', marginBottom: '0.25rem' }}>2</h4>
                <p style={{ color: 'var(--dark-gray)', fontSize: '0.9rem' }}>Companies worked with</p>
              </div>
              <div className="glass-panel stat-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--border-gray)' }}>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--black)', marginBottom: '0.25rem' }}>10+</h4>
                <p style={{ color: 'var(--dark-gray)', fontSize: '0.9rem' }}>Technologies used</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="portfolio-section">
        <h2 className="section-title">Skills</h2>
        <div className="grid-skills" style={{ marginTop: '1rem' }}>
          {skills.map((skillGroup, idx) => (
            <div key={idx} className="glass-panel skill-group">
              <h3>
                {skillGroup.icon}
                {skillGroup.category}
              </h3>
              <div className="skills-list">
                {skillGroup.items.map((item, i) => (
                  <TechStackItem key={i} name={item.name} icon={item.icon} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="portfolio-section">
        <h2 className="section-title">Projects</h2>

        {/* Category Filters */}
        <div className="filter-tabs">
          {['All', 'Full-Stack', 'Machine Learning', 'Backend / Automation'].map((category) => (
            <button
              key={category}
              className={`filter-tab ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid-3" style={{ marginTop: '2rem' }}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-panel project-card">
              <div className="project-info" style={{ padding: '1.5rem' }}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="project-tech-tag">{t}</span>
                  ))}
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <a href={project.link} target="_blank" rel="noreferrer" className="btn-grad" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', margin: '0' }}>
                    View <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE SECTION */}
      <section id="experience" className="portfolio-section">
        <h2 className="section-title">Experience</h2>
        <div className="timeline-container">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-badge"></div>
              <div className="timeline-panel glass-panel">
                <h3>{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <div className="timeline-date">{exp.date}</div>
                <div className="timeline-desc">{exp.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="portfolio-section">
        <h2 className="section-title">Contact</h2>
        <div className="grid-2" style={{ gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
          {/* Contact Info */}
          <div className="glass-panel contact-info-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--black)' }}>Get in touch</h3>
            <p style={{ color: 'var(--dark-gray)', lineHeight: '1.6', marginBottom: '2rem' }}>
              I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--medium-gray)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={24} color="var(--primary-blue)" />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--dark-gray)' }}>Email</p>
                  <p style={{ fontWeight: 500, color: 'var(--black)' }}>firaolbayisa420@gmail.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--medium-gray)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={24} color="var(--primary-blue)" />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--dark-gray)' }}>Phone</p>
                  <p style={{ fontWeight: 500, color: 'var(--black)' }}>+251-96-771-0870</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--medium-gray)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={24} color="var(--primary-blue)" />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--dark-gray)' }}>Location</p>
                  <p style={{ fontWeight: 500, color: 'var(--black)' }}>Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="https://github.com/Firaoll77" target="_blank" rel="noreferrer" className="social-btn social-btn--github" title="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href="https://t.me/Fira_all33" target="_blank" rel="noreferrer" className="social-btn social-btn--telegram" title="Telegram">
                <TelegramIcon size={20} />
              </a>
              <a href="https://instagram.com/fi_ra_all" target="_blank" rel="noreferrer" className="social-btn social-btn--instagram" title="Instagram">
                <InstagramIcon size={20} />
              </a>
              <a href="https://linkedin.com/in/firaol-bayisa-044249316/" target="_blank" rel="noreferrer" className="social-btn social-btn--linkedin" title="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ width: '60px', height: '60px', background: 'var(--primary-blue)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <Send size={30} color="white" />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--black)' }}>Message Sent!</h3>
                <p style={{ color: 'var(--dark-gray)' }}>Thank you for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--black)' }}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-gray)',
                      background: 'var(--light-gray)',
                      color: 'var(--black)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--black)' }}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-gray)',
                      background: 'var(--light-gray)',
                      color: 'var(--black)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--black)' }}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-gray)',
                      background: 'var(--light-gray)',
                      color: 'var(--black)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--black)' }}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-gray)',
                      background: 'var(--light-gray)',
                      color: 'var(--black)',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  ></textarea>
                </div>

                {sendError && (
                  <p style={{ color: 'var(--danger-red)', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center' }}>
                    {sendError}
                  </p>
                )}
                <button
                  type="submit"
                  className="btn-grad"
                  disabled={isSending}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '1rem', margin: '0', opacity: isSending ? 0.7 : 1, cursor: isSending ? 'not-allowed' : 'pointer' }}
                >
                  {isSending ? 'Sending…' : <><span>Send Message</span><Send size={18} /></>}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div style={{ marginBottom: '1rem' }}>
          <p>© {new Date().getFullYear()} Firaol Bayisa</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.85rem' }}>
          <a href="#about" style={{ color: 'var(--dark-gray)', textDecoration: 'none' }}>About</a>
          <a href="#skills" style={{ color: 'var(--dark-gray)', textDecoration: 'none' }}>Skills</a>
          <a href="#projects" style={{ color: 'var(--dark-gray)', textDecoration: 'none' }}>Projects</a>
          <a href="#experience" style={{ color: 'var(--dark-gray)', textDecoration: 'none' }}>Experience</a>
          <a href="#contact" style={{ color: 'var(--dark-gray)', textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default PublicHome;
