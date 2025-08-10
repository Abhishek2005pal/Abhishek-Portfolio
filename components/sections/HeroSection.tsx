'use client';

import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaEye } from 'react-icons/fa';
import { personalInfo } from '../../data/constants';
import { ParticleBackground } from '../ui/ParticleBackground';

export const HeroSection = () => {
  const handleDownloadResume = () => {
    // Simple direct download - just open the URL in a new tab
    window.open(personalInfo.resumeUrl, '_blank');
  };

  const handleViewProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactMe = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-blue-900 to-purple-900 -z-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent -z-19" />
      
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 opacity-30 -z-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 -z-18">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Main Title */}
          <motion.h1 
            className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">Hi, I&apos;m </span>

            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.div
            className="relative mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl text-gray-200 font-light leading-relaxed">
              {personalInfo.tagline}
            </p>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </motion.div>

          {/* Description */}
          <motion.p 
            className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {personalInfo.bio}
          </motion.p>

          {/* Enhanced Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* Primary Download Button */}
            <motion.button
              onClick={handleDownloadResume}
              className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:-translate-y-2 transition-all duration-300 overflow-hidden min-w-[200px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <FaDownload className="mr-3 group-hover:animate-bounce relative z-10" />
              <span className="relative z-10">Download Resume</span>
              <div className="absolute top-0 left-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </motion.button>

            {/* Secondary View Projects Button */}
            <motion.button
              onClick={handleViewProjects}
              className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-blue-400/60 text-blue-300 font-semibold rounded-2xl backdrop-blur-sm hover:bg-blue-500/20 hover:border-blue-300 transform hover:-translate-y-2 transition-all duration-300 min-w-[200px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEye className="mr-3 group-hover:scale-110 transition-transform duration-300" />
              <span>View Projects</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
            </motion.button>

            {/* Tertiary Contact Button */}
            <motion.button
              onClick={handleContactMe}
              className="group relative inline-flex items-center px-8 py-4 bg-gray-800/50 text-gray-200 font-semibold rounded-2xl backdrop-blur-sm border border-gray-600/30 hover:bg-gray-700/60 hover:border-gray-500/50 transform hover:-translate-y-2 transition-all duration-300 min-w-[200px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEnvelope className="mr-3 group-hover:rotate-12 transition-transform duration-300" />
              <span>Contact Me</span>
              <div className="absolute top-1 left-1 right-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </motion.button>
          </motion.div>


        </motion.div>

       
      </div>

      {/* Additional Custom Animations */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.1); }
        }
        
        .animate-gradient-shift {
          animation: gradient-shift 20s ease-in-out infinite;
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};