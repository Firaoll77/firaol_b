import { useState } from 'react';
import {
  ExternalLink,
  Monitor,
  Smartphone,
  RotateCw,
  Maximize2,
  Globe,
  Loader2,
  X
} from 'lucide-react';

export const LiveBrowserFrame = ({
  title,
  liveUrl,
  isFullscreen = false,
  onExpand,
  onClose
}) => {
  const [viewport, setViewport] = useState('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleReload = () => {
    setIsLoaded(false);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className={`demo-browser ${isFullscreen ? 'demo-browser--fullscreen' : ''}`}>
      <div className="demo-browser-bar">
        <div className="demo-url-pill" title={liveUrl}>
          <Globe size={14} className="demo-url-icon" />
          <span className="demo-url-text">{liveUrl}</span>
        </div>

        <div className="demo-browser-actions">
          <div className="demo-viewport-switch" role="group" aria-label="Viewport size">
            <button
              type="button"
              className={`demo-icon-btn ${viewport === 'desktop' ? 'active' : ''}`}
              onClick={() => setViewport('desktop')}
              title="Desktop preview"
              aria-label="Desktop view"
            >
              <Monitor size={15} />
            </button>
            <button
              type="button"
              className={`demo-icon-btn ${viewport === 'mobile' ? 'active' : ''}`}
              onClick={() => setViewport('mobile')}
              title="Mobile preview"
              aria-label="Mobile view"
            >
              <Smartphone size={15} />
            </button>
          </div>

          <button
            type="button"
            className="demo-icon-btn"
            onClick={handleReload}
            title="Reload live app"
            aria-label={`Reload ${title} live demo`}
          >
            <RotateCw size={15} />
          </button>

          {!isFullscreen && onExpand && (
            <button
              type="button"
              className="demo-icon-btn"
              onClick={onExpand}
              title="Expand interactive demo"
              aria-label={`Expand ${title} live demo`}
            >
              <Maximize2 size={15} />
            </button>
          )}

          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="demo-icon-btn"
            title="Open in new tab"
            aria-label={`Open ${title} in new tab`}
          >
            <ExternalLink size={15} />
          </a>

          {isFullscreen && onClose && (
            <button
              type="button"
              className="demo-icon-btn demo-icon-btn--close"
              onClick={onClose}
              title="Close fullscreen preview"
              aria-label="Close fullscreen preview"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className={`demo-stage ${viewport === 'mobile' ? 'demo-stage--mobile' : ''}`}>
        <div className={`demo-frame-shell ${viewport === 'mobile' ? 'demo-frame-shell--mobile' : ''}`}>
          {!isLoaded && (
            <div className="demo-loading-overlay">
              <Loader2 size={22} className="demo-spinner" />
              <span>Loading live application…</span>
            </div>
          )}
          <iframe
            key={reloadKey}
            src={liveUrl}
            title={`${title} Interactive Live Demo`}
            loading="lazy"
            className="demo-iframe"
            onLoad={() => setIsLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
};

const LiveDemoBox = ({ project, index, onExpand }) => {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <article className="project-showcase-card">
      <div className="project-showcase-header">
        <div className="project-showcase-meta">
          <div className="project-meta-row">
            <span className="project-index">{formattedIndex}</span>
            <span className="project-category-label">{project.category}</span>
            {project.featured && (
              <span className="project-category-label">Featured</span>
            )}
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-tech">
            {project.tech.map((t, idx) => (
              <span key={idx} className="project-tech-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="project-showcase-links">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-accent-pill btn-compact"
            >
              Open Live App <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-dark-pill btn-compact"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {project.liveUrl && (
        <LiveBrowserFrame
          title={project.title}
          liveUrl={project.liveUrl}
          onExpand={() => onExpand(project)}
        />
      )}
    </article>
  );
};

export default LiveDemoBox;
