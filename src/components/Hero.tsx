"use client";
import React from 'react';
import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          Web Developer & AI Enthusiast
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-8"
        >
          Specialized in Node.js, REST APIs, and modern web applications.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-4"
        >
          <a href="#projects" className="px-8 py-3 bg-neon-blue hover:bg-blue-700 rounded-full text-white transition-colors">
            View Projects
          </a>
          <a href="#contact" className="px-8 py-3 border border-gray-400 hover:bg-gray-800 rounded-full text-white transition-colors">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;