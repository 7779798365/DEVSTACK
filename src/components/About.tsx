"use client";
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="bg-gray-800 rounded-lg p-8 shadow-lg">
              <p className="text-lg text-gray-300">
                Motivated and detail-oriented Web Developer and AI Enthusiast with strong expertise in Node.js, Express, and MongoDB. Currently enrolled in Certified Agentic AI & Robotics Engineering (PIAIC), focused on building scalable backend systems, secure APIs, and real-world applications.
              </p>
              <ul className="mt-6 space-y-4">
                <li className="flex items-center gap-3">
                  <span className="text-neon-blue">📍</span>
                  <span>Karachi, Pakistan</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-neon-blue">💡</span>
                  <span>Backend-first mindset</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-neon-blue">⚙️</span>
                  <span>Strong problem-solving skills</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-neon-blue">🤖</span>
                  <span>Passion for AI, robotics & scalable systems</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <motion.div
              className="w-64 h-64 bg-gradient-to-br from-neon-blue to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Dev Stack
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;