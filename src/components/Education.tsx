import React from 'react';

const education = [
  {
    institution: "PIAIC",
    program: "Certified Agentic AI & Robotics Engineering (Ongoing)",
  },
  {
    institution: "GIAIC",
    program: "Generative AI & Cloud Computing (Ongoing)",
  },
  {
    institution: "Saylani Mass IT Training (SMIT)",
    program: "Web & Mobile App Development (Ongoing)",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Education & Programs</h2>
        <div className="relative">
          <div className="border-l-2 border-neon-blue absolute h-full top-0 left-1/2 -translate-x-1/2"></div>
          {education.map((edu, index) => (
            <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              <div className="order-1 w-5/12"></div>
              <div className="z-20 flex items-center order-1 bg-gray-800 shadow-xl w-8 h-8 rounded-full">
                <h1 className="mx-auto font-semibold text-lg text-white">{index + 1}</h1>
              </div>
              <div className={`order-1 bg-gray-800 rounded-lg shadow-xl w-5/12 px-6 py-4 ${index % 2 === 0 ? 'text-right' : ''}`}>
                <p className="text-neon-blue">{edu.institution}</p>
                <h3 className="font-bold text-white text-xl">{edu.program}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;