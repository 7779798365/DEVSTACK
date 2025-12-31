"use client";
"use client";
import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "QuickCart – E-Commerce Web Application",
    description: "A modern e-commerce web application focused on delivering a smooth and responsive shopping experience with clean UI and structured frontend architecture.",
    features: ["Product listing & browsing", "Cart functionality", "Responsive, mobile-first design", "Clean, production-ready UI"],
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://quick-cart-ten-lake.vercel.app/",
    github: "https://github.com/7779798365/QuickCart.git",
  },
  {
    title: "Task Management System (Backend-Focused)",
    description: "A secure task management system emphasizing backend architecture, API design, and scalability.",
    features: ["Authentication & authorization", "Full CRUD operations", "REST API architecture", "Clean HTML/CSS UI"],
    stack: ["Node.js", "Express.js", "MongoDB", "HTML/CSS"],
    live: null,
    github: null,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 rounded-lg p-6 shadow-lg flex flex-col"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
              <div>
                <h4 className="font-bold mb-2">Key Features:</h4>
                <ul className="list-disc list-inside mb-4 text-gray-400">
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech, i) => (
                    <span key={i} className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-sm">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="mt-auto flex gap-4">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-neon-blue hover:bg-blue-700 rounded-full text-white transition-colors">
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-6 py-2 border border-gray-400 hover:bg-gray-700 rounded-full text-white transition-colors">
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;