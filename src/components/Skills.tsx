import React from 'react';
import { skills } from '../data/portfolio';

const Skills: React.FC = () => {
  const skillCategories = {
    technical: skills.filter(skill => skill.category === 'technical'),
    tools: skills.filter(skill => skill.category === 'tools'),
    soft: skills.filter(skill => skill.category === 'soft')
  };

  const categoryColors = {
    technical: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    tools: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    soft: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
  };

  const categoryTitles = {
    technical: 'Technical Skills',
    tools: 'Tools & Platforms',
    soft: 'Soft Skills'
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          Skills
        </h2>
        <div className="space-y-12">
          {Object.entries(skillCategories).map(([category, categorySkills]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 text-center">
                {categoryTitles[category as keyof typeof categoryTitles]}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {categorySkills.map((skill, index) => (
                  <span
                    key={index}
                    className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-md ${
                      categoryColors[category as keyof typeof categoryColors]
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
