import React from 'react';
import { Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Nitya Gosain
          </h1>
          <h2 className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 mb-6 font-medium">
            Full Stack Developer | Open Source Contributor | Content Writer
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Building impactful solutions with code, creativity, and community.
          </p>
            
        </div>
      </div>
    </section>
  );
};

export default Hero;
