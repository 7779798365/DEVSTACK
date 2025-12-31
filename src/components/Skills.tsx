"use client";
"use client";
import React from 'react';
import { motion } from 'framer-motion';

const skills = {
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Frontend: ["HTML", "CSS", "JavaScript (ES6+)", "React.js (Beginner)"],
  Databases: ["MongoDB", "MySQL (Basic)", "Firebase (Basic)"],
  "AI & Emerging Tech": ["Agentic AI", "Prompt Engineering", "Robotics Fundamentals"],
  "Tools & Platforms": ["Git & GitHub", "VS Code", "Postman", "Figma", "Vercel & Netlify"],
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillsList], index) => (
            <motion.div
              key={category}
              className="bg-gray-800 rounded-lg p-6 shadow-lg"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-neon-blue">{category}</h3>
              <ul className="space-y-2">
                {skillsList.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;