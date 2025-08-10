'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Component,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Layout,
  Monitor,
  Package,
  Palette,
  Server,
  Settings,
  Terminal,
  Wrench,
  Zap
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/constants';
import { Skill } from '../../types';

export const SkillsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    },
  };

  const itemTransition = {
    duration: 0.5,
    ease: [0.25, 0.46, 0.45, 0.94] as const
  };

  const categorizedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryConfig = {
    programming: { 
      title: 'Programming Languages', 
      icon: Code2, 
      gradient: 'from-violet-500 via-purple-500 to-blue-500',
      bgGradient: 'from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10'
    },
    frontend: { 
      title: 'Frontend Development', 
      icon: Layout, 
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10'
    },
    backend: { 
      title: 'Backend Development', 
      icon: Server, 
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10'
    },
    database: { 
      title: 'Database & Storage', 
      icon: Database, 
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10'
    },
    tools: { 
      title: 'Tools & DevOps', 
      icon: Wrench, 
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      bgGradient: 'from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10'
    }
  };

  // Function to get appropriate Lucide icon based on skill name
  const getSkillIcon = (skillName: string, category: string) => {
    const name = skillName.toLowerCase();
    
    // Programming Languages
    if (name.includes('c++') || name.includes('cpp')) return Terminal;
    if (name.includes('c') && !name.includes('css') && !name.includes('c++')) return FileCode;
    if (name.includes('python')) return Terminal;
    if (name.includes('javascript') || name.includes('js')) return FileCode;
    if (name.includes('typescript') || name.includes('ts')) return Code2;
    if (name.includes('dsa') || name.includes('algorithm')) return Cpu;
    
    // Frontend
    if (name.includes('html') || name.includes('css')) return Layout;
    if (name.includes('react')) return Component;
    if (name.includes('next')) return Globe;
    if (name.includes('bootstrap')) return Palette;
    if (name.includes('tailwind')) return Palette;
    
    // Backend
    if (name.includes('node')) return Server;
    if (name.includes('express')) return Zap;
    if (name.includes('api') || name.includes('rest')) return Globe;
    
    // Database
    if (name.includes('mongo')) return Database;
    if (name.includes('postgres') || name.includes('sql')) return Database;
    
    // Tools
    if (name.includes('git')) return GitBranch;
    if (name.includes('docker')) return Package;
    if (name.includes('code') || name.includes('vs')) return Monitor;
    
    // Default icons by category
    if (category === 'programming') return FileCode;
    if (category === 'frontend') return Layout;
    if (category === 'backend') return Server;
    if (category === 'database') return Database;
    if (category === 'tools') return Wrench;
    
    return Settings; // Default fallback
  };

  const getSkillLevel = (level: number) => {
    if (level >= 80) return { text: 'Expert', color: 'text-green-600 dark:text-green-400' };
    if (level >= 60) return { text: 'Intermediate', color: 'text-yellow-600 dark:text-yellow-400' };
    return { text: 'Beginner', color: 'text-gray-600 dark:text-gray-400' };
  };

  return (
    <section id="skills" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Skills & <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Technologies and tools I use to craft exceptional digital experiences
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {Object.entries(categorizedSkills).map(([category, categorySkills]) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            if (!config) return null;
            
            const IconComponent = config.icon;
            
            return (
              <motion.div
                key={category}
                variants={itemVariants}
                transition={itemTransition}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${config.bgGradient} backdrop-blur-sm border border-white/10 p-8`}
              >
                {/* Category Header */}
                <div className="flex items-center mb-8">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${config.gradient} mr-4 shadow-lg`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {config.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {categorySkills.length} skills
                    </p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {categorySkills.map((skill, index) => {
                    const SkillIcon = getSkillIcon(skill.name, category);
                    const skillLevel = getSkillLevel(skill.level);
                    
                    return (
                      <motion.div
                        key={skill.name}
                        variants={itemVariants}
                        transition={itemTransition}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="group bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        {/* Skill Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${config.gradient} group-hover:scale-110 transition-transform`}>
                              <SkillIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                {skill.name}
                              </h4>
                              <span className={`text-sm font-medium ${skillLevel.color}`}>
                                {skillLevel.text}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={`text-2xl font-bold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
                              {skill.level}%
                            </span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="relative">
                          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${config.gradient} rounded-full relative shadow-sm`}
                              initial={{ width: 0 }}
                              animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                              transition={{ 
                                duration: 1.5, 
                                delay: index * 0.1,
                                ease: [0.25, 0.46, 0.45, 0.94] as const
                              }}
                            >
                              {/* Animated shine effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-pulse" />
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Skill Statistics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <motion.div 
            variants={itemVariants}
            transition={itemTransition}
            className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              {skills.filter(s => s.category === 'programming').length}
            </div>
            <div className="text-sm text-gray-300 font-medium">Programming Languages</div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            transition={itemTransition}
            className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent mb-2">
              {skills.filter(s => s.category === 'frontend').length + skills.filter(s => s.category === 'backend').length}
            </div>
            <div className="text-sm text-gray-300 font-medium">Web Technologies</div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            transition={itemTransition}
            className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              {skills.filter(s => s.category === 'database').length}
            </div>
            <div className="text-sm text-gray-300 font-medium">Database Systems</div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            transition={itemTransition}
            className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
              {Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)}%
            </div>
            <div className="text-sm text-gray-300 font-medium">Average Proficiency</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};