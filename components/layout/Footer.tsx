'use client';

import { motion } from 'framer-motion';
import { ArrowUp, Github, Heart, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';
import { navItems, personalInfo, socialLinks } from '../../data/constants';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Function to get the appropriate Lucide icon for each social platform
  const getSocialIcon = (socialName: string) => {
    switch (socialName.toLowerCase()) {
      case 'instagram':
        return <Instagram size={18} />;
      case 'linkedin':
        return <Linkedin size={18} />;
      case 'twitter':
        return <Twitter size={18} />;
      case 'github':
        return <Github size={18} />;
      case 'email':
      case 'gmail':
        return <Mail size={18} />;
      default:
        return <Mail size={18} />;
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-600" />
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-4">
                  {personalInfo.name.split(' ').map((name, index) => (
                    <span key={index} className={index === 0 ? 'text-primary-400' : ''}>
                      {name}
                      {index === 0 && ' '}
                    </span>
                  ))}
                </h3>
                <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                  {personalInfo.tagline}. Always excited to work on new projects and collaborate with amazing people.
                </p>
                
                {/* Social Links */}
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors duration-300"
                      style={{ '--hover-color': social.color } as React.CSSProperties}
                    >
                      {getSocialIcon(social.name)}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {navItems.map((item, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleNavClick(item.href)}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>{personalInfo.email}</p>
                  <p>{personalInfo.phone}</p>
                  <p>{personalInfo.location}</p>
                </div>
                
                {/* Theme Toggle
                <div className="mt-4">
                  <span className="text-sm text-gray-400 block mb-2">Theme</span>
                  <ThemeToggle />
                </div> */}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm flex items-center"
              >
                © {currentYear} {personalInfo.name}. Made with 
                <Heart className="text-red-500 mx-1 animate-pulse" size={16} fill="currentColor" /> 
                and lots of ☕
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 mt-4 md:mt-0"
              >
                <span className="text-gray-400 text-sm">Built with Next.js & Tailwind CSS</span>
                <button
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                  aria-label="Scroll to top"
                >
                  <ArrowUp size={16} className="group-hover:animate-bounce" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};