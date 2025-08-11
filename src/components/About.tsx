import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          { }
          <div className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I am a BTech CSE student at Panipat Institute of Engineering and Technology (2024–2028) with experience in full stack development, open source contributions, content writing, and leadership roles in hackathons and tech communities.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Passionate about blockchain, Web3, and creating impactful products that make a difference in people's lives. I love combining technical expertise with creative problem-solving to build solutions that matter.
            </p>
          </div>

          { }
          <div className="flex justify-center">
            <img
              src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTZleWt0d2hldzhvN3BoZDd6YTFnbjZzd3c0Y2I2Y3R5dGJjaXJmciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Cmr1OMJ2FN0B2/giphy.gif"
              className="rounded-lg shadow-lg max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
