import React from 'react';

const interests = [
  "Backend-focused development",
  "AI & robotics learning",
  "Hackathons & tech events",
  "Continuous learning mindset",
];

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Experience & Interests</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {interests.map((interest, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 shadow-lg">
              <p className="text-lg font-semibold text-gray-300">{interest}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;