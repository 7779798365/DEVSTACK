import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 bg-transparent">
      <div className="text-2xl font-bold">Dev Stack</div>
      <nav>
        <ul className="flex space-x-6">
          <li><a href="#about" className="hover:text-neon-blue transition-colors">About</a></li>
          <li><a href="#skills" className="hover:text-neon-blue transition-colors">Skills</a></li>
          <li><a href="#projects" className="hover:text-neon-blue transition-colors">Projects</a></li>
          <li><a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;