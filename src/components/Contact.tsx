'use client';

"use client";
import React, { useState } from 'react';
import SocialIcon from './SocialIcon';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): Record<string, string> => {
    let newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('Form data submitted:', formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' }); // Clear form
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>
        <div className="text-center mb-12">
          <p className="text-xl text-gray-400 mb-8">Let’s build something impactful together.</p>
          <div className="flex justify-center gap-8 text-left">
            <div>
              <h3 className="font-bold text-lg text-neon-blue">Emails</h3>
              <a href="mailto:marketing.moosa10@gmail.com" className="block hover:text-neon-blue transition-colors">marketing.moosa10@gmail.com</a>
              <a href="mailto:shayankareem000@gmail.com" className="block hover:text-neon-blue transition-colors">shayankareem000@gmail.com</a>
            </div>
            <div>
              <h3 className="font-bold text-lg text-neon-blue">Phones</h3>
              <p>0333-2172037</p>
              <p>0310-2045986</p>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-8">
            <SocialIcon href="https://github.com/your-github">
              <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <title>GitHub</title>
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.42 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.73.084-.73 1.205.086 1.838 1.238 1.838 1.238 1.07 1.835 2.809 1.305 3.49.998.108-.77.42-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.13-3.18 0 0 1.005-.322 3.3.998.96-.262 1.98-.392 3-.398 1.02.006 2.04.136 3 .398 2.28-1.32 3.285-.998 3.285-.998.67 1.657.26 2.877.13 3.18.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://linkedin.com/in/your-linkedin">
              <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <title>LinkedIn</title>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.32-.023-3.017-1.831-3.017-1.834 0-2.113 1.432-2.113 2.921v5.665H9.998V9.61h3.413v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.064-2.065c0-1.136.92-2.063 2.064-2.063 1.139 0 2.064.927 2.064 2.063 0 1.137-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9.61h3.564v10.842zM22.227 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.456C23.207 24 24 23.227 24 22.271V1.729C24 .774 23.207 0 22.227 0z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          {isSubmitted && (
            <p className="text-green-500 text-center mb-4">Message sent successfully!</p>
          )}
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-400 mb-2">Name</label>
            <input type="text" id="name" value={formData.name} onChange={handleChange} className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-neon-blue" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-400 mb-2">Email</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-neon-blue" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-gray-400 mb-2">Message</label>
            <textarea id="message" rows={4} value={formData.message} onChange={handleChange} className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-neon-blue"></textarea>
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>
          <div className="text-center">
            <button type="submit" className="px-8 py-3 bg-neon-blue hover:bg-blue-700 rounded-full text-white transition-colors">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;