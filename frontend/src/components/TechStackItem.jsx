import React from 'react';

const TechStackItem = ({ name, icon }) => {
  return (
    <div className="tech-stack-item">
      <div className="tech-stack-logo">
        {icon ? (
          typeof icon === 'string' ? (
            <i className={icon} style={{ fontSize: '1.25rem' }}></i>
          ) : (
            React.createElement(icon, { size: 18 })
          )
        ) : (
          name.charAt(0)
        )}
      </div>
      <span className="tech-stack-name">{name}</span>
    </div>
  );
};

export default TechStackItem;
