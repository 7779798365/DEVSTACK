import React from 'react';

const WhatsAppButton = () => {
  const phoneNumber = "923332172037"; // WhatsApp number in international format
  const message = "Hello Dev Stack, I'm interested in your services."; // Pre-filled message

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center z-50 transition-transform transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M12.04 2.34c-5.33 0-9.67 4.34-9.67 9.67 0 1.9 0.56 3.69 1.54 5.29L2.04 22l5.44-1.42c1.5 0.82 3.19 1.25 4.56 1.25 5.33 0 9.67-4.34 9.67-9.67S17.37 2.34 12.04 2.34zM16.94 15.68c-0.19 0.46-0.65 0.59-1.09 0.54-0.44-0.05-1.52-0.57-1.97-0.81-0.45-0.25-0.77-0.37-1.09 0.37-0.32 0.74-0.96 1.48-1.18 1.6-0.22 0.12-0.44 0.18-0.81 0.06-0.37-0.12-0.9-0.37-1.72-1.02-0.64-0.5-1.06-1.19-1.39-1.66-0.32-0.48-0.04-0.74 0.22-0.98 0.23-0.23 0.44-0.5 0.65-0.74 0.22-0.22 0.29-0.37 0.37-0.59s0.03-0.37-0.09-0.61c-0.12-0.25-0.37-0.59-0.54-0.81-0.19-0.22-0.37-0.18-0.54-0.12s-0.37 0.12-0.59 0.29c-0.22 0.18-0.45 0.32-0.61 0.46-0.19 0.12-0.37 0.37-0.54 0.54s-0.29 0.37-0.44 0.54c-0.45 0.46-0.9 0.98-0.9 1.48s0.12 0.98 0.29 1.18c0.18 0.22 0.37 0.37 0.54 0.46s0.37 0.22 0.54 0.37c0.64 0.46 1.28 0.9 1.92 1.34 0.64 0.46 1.28 0.81 1.92 1.18 0.74 0.46 1.48 0.74 2.22 0.93s1.39 0.06 2.03-0.37c0.64-0.43 1.09-0.98 1.48-1.55 0.37-0.59 0.46-0.98 0.59-1.18s0.05-0.37-0.07-0.54c-0.12-0.19-0.19-0.29-0.37-0.46z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;