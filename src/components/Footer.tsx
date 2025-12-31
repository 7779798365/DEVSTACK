import React from 'react';
import SocialIcon from './SocialIcon';

const Footer = () => {
  return (
    <footer className="py-6 text-center text-gray-500">
      <div className="container mx-auto">
        <div className="flex justify-center gap-6 mb-4">
          <SocialIcon href="https://github.com/7779798365">
            <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <title>GitHub</title>
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.42 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.73.084-.73 1.205.086 1.838 1.238 1.838 1.238 1.07 1.835 2.809 1.305 3.49.998.108-.77.42-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.13-3.18 0 0 1.005-.322 3.3.998.96-.262 1.98-.392 3-.398 1.02.006 2.04.136 3 .398 2.28-1.32 3.285-.998 3.285-.998.67 1.657.26 2.877.13 3.18.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </SocialIcon>
          <SocialIcon href="https://www.linkedin.com/in/muhammad-moosa-133166376/">
            <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <title>LinkedIn</title>
              <path d="M20.447 20.452h-3.554v-5.569c0-1.32-.023-3.017-1.831-3.017-1.834 0-2.113 1.432-2.113 2.921v5.665H9.998V9.61h3.413v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.064-2.065c0-1.136.92-2.063 2.064-2.063 1.139 0 2.064.927 2.064 2.063 0 1.137-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9.61h3.564v10.842zM22.227 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.456C23.207 24 24 23.227 24 22.271V1.729C24 .774 23.207 0 22.227 0z" />
            </svg>
          </SocialIcon>
        </div>
        <div className="flex justify-center gap-4 mb-4 text-gray-400">
          <a href="mailto:marketing.moosa10@gmail.com" className="hover:text-neon-blue transition-colors">marketing.moosa10@gmail.com</a>
          <a href="mailto:shayankareem000@gmail.com" className="hover:text-neon-blue transition-colors">shayankareem000@gmail.com</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Dev Stack. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;