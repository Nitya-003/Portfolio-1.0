import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { contact } from '../data/portfolio';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-gray-900 dark:text-white">
          Get In Touch
        </h2>
        <div className="max-w-2xl mx-auto mb-12">
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology and innovation. Feel free to reach out!
          </p>
        </div>
        <div className="flex justify-center items-center gap-8">
          <a
            href={`mailto:${contact.email}`}
            className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{contact.email}</p>
          </a>
          
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Linkedin className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">LinkedIn</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Connect with me</p>
          </a>
          
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Github className="w-8 h-8 text-gray-600 dark:text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">GitHub</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">View my projects</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
