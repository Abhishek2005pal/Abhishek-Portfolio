
// Updated React component
import { codingPlatforms } from '@/data/constants';
import { ExternalLink, Trophy } from 'lucide-react';
import Image from 'next/image'; // Add this import for Next.js Image component

const CodingProblemsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black p-8" id="coding-platforms">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r dark:text-white mb-4">
            Coding Journey
          </h1>
          <p className="text-lg text-gray-300">
            My competitive programming achievements across different platforms
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {codingPlatforms.map((platform, index) => (
            <a
              key={index}
              href={platform.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-800 rounded-2xl shadow-xl border-2 border-sky-500/30 hover:border-sky-400/50 p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20 cursor-pointer group"
            >
              {/* Platform Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  {/* Replace emoji with Image component */}
                  <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={platform.imagePath}
                      alt={`${platform.platform} logo`}
                      width={48}
                      height={48}
                      className="object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-sky-300 transition-colors duration-300">
                      {platform.platform}
                    </h3>
                  </div>
                </div>
                <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-sky-400 transition-colors duration-300" />
              </div>

              {/* Stats - Only Problems and Streak */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-sky-400" />
                    <span className="text-gray-300 font-medium">Problems Solved</span>
                  </div>
                  <span className="text-2xl font-bold text-sky-300">{platform.stats.problemsSolved}</span>
                </div>

                {platform.stats.streak && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 text-2xl">🔥</span>
                      <span className="text-gray-300 font-medium">Current Streak</span>
                    </div>
                    <span className="text-2xl font-bold text-cyan-300">{platform.stats.streak}</span>
                  </div>
                )}
              </div>

              {/* Gradient bottom border */}
              <div className="mt-8 h-1 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full group-hover:from-sky-400 group-hover:to-blue-500 transition-all duration-300"></div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CodingProblemsPage;