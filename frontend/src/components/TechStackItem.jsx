import React from 'react';

/**
 * TechStackItem — icon chip for the skills grid.
 *
 * Props:
 *   name   {string}                  display label
 *   icon   {React component | null}  react-icons component
 *   brand  {string | null}           brand hex, e.g. '#61dafb'
 *
 * The brand color is applied at reduced opacity so it reads as a
 * gentle tint rather than a full brand colour swatch.
 * CSS handles the mixing via color-mix(); the hex is exposed as
 * --brand on the logo box so both the icon fill and the background
 * tint derive from one value.
 */
const TechStackItem = ({ name, icon, brand }) => {
  const logoStyle = brand
    ? { '--brand': brand }
    : undefined;

  return (
    <div className="tech-stack-item">
      <div
        className={`tech-stack-logo${brand ? ' tech-stack-logo--branded' : ''}`}
        style={logoStyle}
        aria-hidden="true"
      >
        {icon ? React.createElement(icon, { size: 14 }) : (
          <span style={{ fontSize: '0.68rem', fontWeight: 700, lineHeight: 1 }}>
            {name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <span className="tech-stack-name">{name}</span>
    </div>
  );
};

export default TechStackItem;
