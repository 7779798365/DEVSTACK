import React, { ReactNode } from 'react';

interface SocialIconProps {
  href: string;
  children: ReactNode;
}

const SocialIcon = ({ href, children }: SocialIconProps) => {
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