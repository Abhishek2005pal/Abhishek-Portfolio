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
    <section id="about" className="ambient-background relative min-h-screen overflow-hidden bg-slate-950 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-8 text-center sm:mb-10"
        >
          <motion.h2 
            variants={itemVariants}
            transition={itemTransition}
            className="mb-3 text-4xl font-bold text-white sm:text-5xl"
          >
            About{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            transition={itemTransition}
            className="mx-auto max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            A Computer Science graduate creating intuitive digital products through thoughtful full-stack engineering.
          </motion.p>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            transition={itemTransition}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative mx-auto h-[26rem] w-72 sm:h-[30rem] sm:w-80 lg:h-[30rem] lg:w-80">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-300/10 to-sky-500/5 shadow-2xl shadow-cyan-950/30" />
              <div className="absolute -inset-1 -rotate-1 rounded-[1.8rem] border border-white/10" />
              
              {/* Profile Image */}
              <div className="absolute inset-2 overflow-hidden rounded-[1.55rem] border border-white/10 bg-slate-900 shadow-xl">
                <Image
                  src={personalInfo.profileImage}
                  alt={`Portrait of ${personalInfo.name}`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 384px"
                  className="rounded-[1.55rem] object-cover object-[center_20%] transition-transform duration-700 hover:scale-[1.03]"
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
            className="space-y-4"
          >
            <motion.div variants={itemVariants} transition={itemTransition}>
              <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                Hello! I&apos;m{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {personalInfo.name.split(' ')[0]}
                </span>
              </h3>
              <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                I&apos;m a Software Developer and 2026 Computer Science and Engineering graduate from IIIT Kalyani, with hands-on experience at Editorji Technologies (RPSG Group) and Mensa Brands. My work spans full-stack development, REST APIs, and databases. I enjoy solving real-world problems with clean code and thoughtful engineering, and I&apos;m seeking Software Engineer opportunities where I can contribute and grow.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants} transition={itemTransition} className="flex items-center gap-3 rounded-2xl border border-cyan-300/15 bg-slate-900/80 p-4 shadow-lg shadow-black/10">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/10">
                <FaGraduationCap className="h-5 w-5 text-cyan-300" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h4 className="font-semibold text-white">Education</h4>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs font-medium text-emerald-200">Graduated 2026</span>
                </div>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-300">{personalInfo.education}</p>
              </div>
            </motion.div>

            {/* Interests & Skills */}
            <motion.div variants={itemVariants} transition={itemTransition} className="flex items-start gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-fuchsia-300/15 bg-fuchsia-400/10">
                <FaHeart className="h-5 w-5 text-fuchsia-300" />
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-white">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-300/20 hover:bg-cyan-300/10"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Enhanced Stats with Global Vote Display */}
            <motion.div variants={itemVariants} transition={itemTransition} className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-2xl border border-cyan-300/10 bg-cyan-400/[0.06] p-3 text-center sm:p-4">
                <div className="mb-1 text-3xl font-bold text-cyan-300">10+</div>
                <div className="text-xs font-medium text-slate-300 sm:text-sm">Projects</div>
              </div>
              <div className="rounded-2xl border border-sky-300/10 bg-sky-400/[0.06] p-3 text-center sm:p-4">
                <div className="mb-1 text-3xl font-bold text-sky-300">2</div>
                <div className="text-xs font-medium text-slate-300 sm:text-sm">Internships</div>
              </div>
              <div className="rounded-2xl border border-emerald-300/10 bg-emerald-400/[0.06] p-3 text-center sm:p-4">
                <div className="mb-1 text-3xl font-bold text-emerald-300">500+</div>
                <div className="text-xs font-medium text-slate-300 sm:text-sm">Problems Solved</div>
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