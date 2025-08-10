'use client';

import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCode, FaMapMarkerAlt } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { experiences } from '../../data/constants';

export const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'internship':
        return 'from-blue-500 to-blue-600';
      case 'fulltime':
        return 'from-green-500 to-green-600';
      case 'freelance':
        return 'from-purple-500 to-purple-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'internship':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'fulltime':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'freelance':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <section id="experience" className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            My{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A journey through my professional experiences and growth
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className={`grid gap-8 ${
            experiences.length === 1 
              ? 'grid-cols-1 max-w-md mx-auto'
              : experiences.length === 2 
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              variants={itemVariants}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2">
                
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${getTypeColor(experience.type)} flex items-center justify-center shadow-lg`}>
                    <FaBriefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getTypeBadgeColor(experience.type)}`}>
                    {experience.type.charAt(0).toUpperCase() + experience.type.slice(1)}
                  </div>
                </div>

                {/* Job Title */}
                <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                  {experience.role}
                </h3>
                
                {/* Company */}
                <h4 className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                  {experience.company}
                </h4>
                
                {/* Meta Info */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-300 text-sm">
                    <FaCalendarAlt className="w-4 h-4 mr-2 text-blue-400" />
                    {experience.duration}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm">
                    <FaMapMarkerAlt className="w-4 h-4 mr-2 text-green-400" />
                    {experience.location}
                  </div>
                </div>

                {/* Key Achievement */}
                <div className="mb-6">
                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {experience.description[0]}
                  </p>
                </div>

                {/* Top Technologies */}
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gradient-to-r from-gray-700/50 to-gray-600/50 text-gray-200 rounded-full text-xs font-medium border border-gray-600/30 hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {experience.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-gradient-to-r from-gray-700/50 to-gray-600/50 text-gray-400 rounded-full text-xs font-medium border border-gray-600/30">
                      +{experience.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-bl-full rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full">
            <FaCode className="w-4 h-4 mr-3 text-blue-400" />
            <span className="text-blue-200 text-sm font-medium">Always learning, always growing</span>
          </div>
        </motion.div>
      </div>

      {/* Custom CSS for line clamp */}
      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};