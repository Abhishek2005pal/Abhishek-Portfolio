'use client';

import { motion } from 'framer-motion';
import Image from "next/image";
import { useCallback, useEffect, useState } from 'react';
import { FaGraduationCap, FaHeart, FaThumbsUp } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '../../data/constants';

export const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Define types
  interface CounterState {
    love: number;
    thumbsUp: number;
  }

  type CounterType = keyof CounterState;

  // State for icon counters and user vote
  const [counters, setCounters] = useState<CounterState>({
    love: 0,
    thumbsUp: 0,
  });
  const [userVoted, setUserVoted] = useState<CounterType | null>(null);
  const [showResetButton, setShowResetButton] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>('');

  // Generate or get user ID
  useEffect(() => {
    let storedUserId = localStorage.getItem('portfolioUserId');
    if (!storedUserId) {
      storedUserId = 'user_' + Math.random().toString(36).substr(2, 9) + Date.now();
      localStorage.setItem('portfolioUserId', storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  // Load vote counts from database
  const fetchVotes = useCallback(async () => {
    try {
      const response = await fetch('/api/votes');
      const data = await response.json();
      setCounters({ love: data.love, thumbsUp: data.thumbsUp });
      
      // Check user's previous vote from localStorage
      const savedUserVote = localStorage.getItem('userVote') as CounterType | null;
      setUserVoted(savedUserVote);
    } catch (error) {
      console.error('Error fetching votes:', error);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      fetchVotes();
    }
  }, [userId, fetchVotes]);

  // Add keyboard listener for Ctrl+Shift+R to show reset button
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'R') {
        event.preventDefault();
        setShowResetButton(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Reset counters function (for development) - This would need admin API
  const resetCounters = (): void => {
    setCounters({ love: 0, thumbsUp: 0 });
    setUserVoted(null);
    setShowResetButton(false);
    localStorage.removeItem('userVote');
    // Note: This only resets locally, you'd need admin API for global reset
  };

  // Handle icon clicks with API call
  const handleIconClick = async (type: CounterType): Promise<void> => {
    if (!userId) return;

    try {
      const response = await fetch('/api/votes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type,
          action: 'add',
          userId
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setCounters({ love: data.love, thumbsUp: data.thumbsUp });
        setUserVoted(data.userVoted);
        
        // Update localStorage
        if (data.userVoted) {
          localStorage.setItem('userVote', data.userVoted);
        } else {
          localStorage.removeItem('userVote');
        }
      }
    } catch (error) {
      console.error('Error updating vote:', error);
    }
  };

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
      y: 30 
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const itemTransition = {
    duration: 0.6,
  };

  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black p-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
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
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            transition={itemTransition}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            About{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            transition={itemTransition}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Discover my journey in technology, from competitive programming to building 
            innovative solutions that make a difference
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            transition={itemTransition}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative mx-auto w-80 h-[30rem] lg:w-96 lg:h-[36rem]">
              {/* Refined Background Frame */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 rounded-3xl p-1" />
              <div className="absolute inset-1 bg-gradient-to-r from-cyan-400/20 via-blue-500/20 to-purple-600/20 rounded-3xl p-1" />
              
              {/* Profile Image */}
              <div className="absolute inset-2 rounded-2xl overflow-hidden border-2 border-white/20 backdrop-blur-sm">
                <Image
                  src={personalInfo.profileImage}
                  alt="Profile"
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>

              {/* Hidden Reset Button - Only shows when Ctrl+Shift+R is pressed */}
              {showResetButton && (
                <motion.button 
                  onClick={resetCounters}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-8 -right-8 bg-red-600/80 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-full shadow-lg backdrop-blur-sm border border-red-400/30 z-20"
                  title="Reset locally (Dev only)"
                >
                  🔄 Reset Local
                </motion.button>
              )}

              {/* Clickable Floating Icons with Global Counters */}
              {/* Love Icon - Top Right */}
              <motion.div 
                className="absolute -top-4 -right-4 group cursor-pointer"
                onClick={() => handleIconClick('love')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className={`relative transition-all duration-300 ${
                  userVoted === 'love' 
                    ? 'scale-110' 
                    : 'hover:scale-105'
                }`}>
                  {/* Background glow for voted state */}
                  {userVoted === 'love' && (
                    <div className="absolute -inset-2 bg-red-500/30 rounded-full blur-md animate-pulse" />
                  )}
                  <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    userVoted === 'love' 
                      ? 'bg-gradient-to-r from-red-500/40 to-pink-500/40 border-2 border-red-400/60 shadow-lg shadow-red-500/25' 
                      : 'bg-gray-800/60 border border-gray-600/40 hover:bg-red-500/20 hover:border-red-400/40'
                  }`}>
                    <FaHeart className={`w-6 h-6 animate-float transition-all duration-300 ${
                      userVoted === 'love' 
                        ? 'text-red-400 drop-shadow-lg' 
                        : 'text-red-300 hover:text-red-400'
                    }`} />
                  </div>
                  {/* Global Counter Badge */}
                  {counters.love > 0 && (
                    <div className="absolute -top-2 -right-2 bg-white text-red-500 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg border border-red-200">
                      {counters.love}
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Thumbs Up Icon - Bottom Left */}
              <motion.div 
                className="absolute -bottom-4 -left-4 group cursor-pointer"
                onClick={() => handleIconClick('thumbsUp')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{ animationDelay: '1s' }}
              >
                <div className={`relative transition-all duration-300 ${
                  userVoted === 'thumbsUp' 
                    ? 'scale-110' 
                    : 'hover:scale-105'
                }`}>
                  {/* Background glow for voted state */}
                  {userVoted === 'thumbsUp' && (
                    <div className="absolute -inset-2 bg-yellow-500/30 rounded-full blur-md animate-pulse" />
                  )}
                  <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    userVoted === 'thumbsUp' 
                      ? 'bg-gradient-to-r from-yellow-500/40 to-orange-500/40 border-2 border-yellow-400/60 shadow-lg shadow-yellow-500/25' 
                      : 'bg-gray-800/60 border border-gray-600/40 hover:bg-yellow-500/20 hover:border-yellow-400/40'
                  }`}>
                    <FaThumbsUp className={`w-6 h-6 animate-float transition-all duration-300 ${
                      userVoted === 'thumbsUp' 
                        ? 'text-yellow-400 drop-shadow-lg' 
                        : 'text-yellow-300 hover:text-yellow-400'
                    }`} />
                  </div>
                  {/* Global Counter Badge */}
                  {counters.thumbsUp > 0 && (
                    <div className="absolute -top-2 -right-2 bg-white text-yellow-500 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg border border-yellow-200">
                      {counters.thumbsUp}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} transition={itemTransition}>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Hello! I&apos;m{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {personalInfo.name.split(' ')[0]}
                </span>
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {personalInfo.bio}
              </p>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants} transition={itemTransition} className="flex items-start space-x-4 p-6 bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <FaGraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white mb-2">Education</h4>
                <p className="text-blue-300 font-medium">{personalInfo.education}</p>
              </div>
            </motion.div>

            {/* Interests & Skills */}
            <motion.div variants={itemVariants} transition={itemTransition} className="flex items-start space-x-4 p-6 bg-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <FaHeart className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white mb-3">Interests</h4>
                <div className="flex flex-wrap gap-3 mt-3">
                  {personalInfo.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-white rounded-full text-sm font-medium border border-gray-600/50 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Enhanced Stats with Global Vote Display */}
            <motion.div variants={itemVariants} transition={itemTransition} className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center p-6 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl backdrop-blur-sm border border-blue-500/20">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">10+</div>
                <div className="text-sm text-gray-300 font-medium">Projects</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">1+</div>
                <div className="text-sm text-gray-300 font-medium">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-green-600/20 to-teal-600/20 rounded-2xl backdrop-blur-sm border border-green-500/20">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent mb-2">500+</div>
                <div className="text-sm text-gray-300 font-medium">Problems Solved</div>
              </div>
            </motion.div>

            {/* Global Engagement Stats */}
            <motion.div variants={itemVariants} transition={itemTransition} className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-2xl backdrop-blur-sm border border-slate-600/50">
              <h4 className="text-lg font-semibold text-white mb-3">Portfolio Engagement</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FaHeart className="text-red-400" />
                  <span className="text-gray-300">{counters.love} Loves</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaThumbsUp className="text-yellow-400" />
                  <span className="text-gray-300">{counters.thumbsUp} Likes</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Additional CSS for custom animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};