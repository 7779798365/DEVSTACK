import React from 'react';

const SocialIcon = ({ href, children }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-neon-blue transition-colors text-2xl"
    >
      {children}
    </a>
  );
};

export default SocialIcon;