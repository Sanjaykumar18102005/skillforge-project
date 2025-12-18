import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';
import { Gamepad2, Skull, Swords, Ghost, Play, Lock, ExternalLink } from 'lucide-react';
import CriticalThinkingGame from '../components/games/CriticalThinkingGame';
import SQLGame from '../components/games/SQLGame';
import PromptEngineeringGame from '../components/games/PromptEngineeringGame';
import TriviaGame from '../components/games/TriviaGame';
import TypingGame from '../components/games/TypingGame';
import MemoryGame from '../components/games/MemoryGame';
import { useAuth } from '../context/AuthContext';

const GamesPage: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const { user } = useAuth();

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'zombie': return Skull;
      case 'combat': return Swords;
      case 'horror': return Ghost;
      default: return Gamepad2;
    }
  };

  const getThemeColor = (theme: string) => {
    switch (theme) {
      case 'zombie': return 'from-green-600 to-red-600';
      case 'combat': return 'from-red-600 to-orange-600';
      case 'horror': return 'from-purple-600 to-indigo-600';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const handleGameComplete = (score: number) => {
    setGameStarted(false);
    setSelectedGame(null);
    // Here you would update user progress in a real app
    console.log(`Game completed with score: ${score}`);
  };

  const renderGame = () => {
    if (!selectedGame || !gameStarted) return null;

    switch (selectedGame) {
      case 'critical-thinking':
        return <CriticalThinkingGame onComplete={handleGameComplete} />;
      case 'sql-queries':
        return <SQLGame onComplete={handleGameComplete} />;
      case 'prompt-engineering':
        return <PromptEngineeringGame onComplete={handleGameComplete} />;
      case 'trivia-challenge':
        return <TriviaGame onComplete={handleGameComplete} />;
      case 'typing-speed':
        return <TypingGame onComplete={handleGameComplete} />;
      case 'memory-matrix':
        return <MemoryGame onComplete={handleGameComplete} />;
      default:
        return null;
    }
  };

  if (gameStarted && selectedGame) {
    return (
      <div className="fixed inset-x-0 top-[64px] bottom-0 z-40">
        {renderGame()}
        <button
          onClick={() => {
            setGameStarted(false);
            setSelectedGame(null);
          }}
          className="absolute top-4 right-4 z-50 bg-black/80 hover:bg-black text-white px-4 py-2 rounded-lg transition-colors"
        >
          Exit Game
        </button>
      </div>
    );
  }

  const externalGames = [
    {
      name: 'CodinGame',
      description: 'Practice coding and algorithm skills with fun interactive games.',
      link: 'https://www.codingame.com/',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      name: 'HiberWorld',
      description: 'Create and explore your own 3D games and worlds.',
      link: 'https://www.hiberworld.com/',
      color: 'from-purple-600 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 cyber-grid p-8 rounded-2xl"
        >
          <h1 className="text-5xl font-bold text-white mb-4 glitch-text" data-text="Combat Arena">
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Combat Arena
            </span>
          </h1>
          <p className="text-purple-300 text-xl">Choose your battlefield and prove your skills</p>
        </motion.div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const ThemeIcon = getThemeIcon(skill.theme);
            const isUnlocked = (user?.level ?? 0) >= (index * 5 + 1);
            
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={isUnlocked ? { scale: 1.05 } : {}}
                className={`relative group ${
                  isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                }`}
                onClick={() => isUnlocked && setSelectedGame(skill.id)}
              >
                <div className={`bg-gradient-to-br ${getThemeColor(skill.theme)} p-1 rounded-xl`}>
                  <div className="bg-black/80 backdrop-blur-sm rounded-lg p-6 h-full ">
                    {/* Lock overlay for locked games */}
                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
                        <div className="text-center">
                          <Lock className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-400 font-semibold">Level {index * 5 + 1} Required</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between mb-4">
                      <ThemeIcon className="w-12 h-12 text-white" />
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        skill.difficulty === 'advanced' ? 'bg-red-900/60 text-red-300' :
                        skill.difficulty === 'intermediate' ? 'bg-yellow-900/60 text-yellow-300' :
                        'bg-green-900/60 text-green-300'
                      }`}>
                        {skill.difficulty}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">{skill.name}</h3>
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed">{skill.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Game Type:</span>
                        <span className="text-white font-semibold">{skill.gameType}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">XP Reward:</span>
                        <span className="text-yellow-400 font-semibold">{skill.xpReward}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Duration:</span>
                        <span className="text-white font-semibold">{skill.estimatedTime}</span>
                      </div>
                    </div>

                    {isUnlocked && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGame(skill.id);
                          setGameStarted(true);
                        }}
                        className={`w-full bg-gradient-to-r ${getThemeColor(skill.theme)} hover:shadow-lg hover:shadow-current/20 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2`}
                      >
                        <Play className="w-5 h-5" />
                        <span>Enter Battle</span>
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* External Educational Games */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6">External Educational Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {externalGames.map((game, idx) => (
              <motion.a
                key={idx}
                href={game.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`block bg-gradient-to-br ${game.color} p-1 rounded-xl`}
              >
                <div className="bg-black/80 backdrop-blur-sm rounded-lg p-6 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between">
                      {game.name} <ExternalLink className="w-5 h-5 text-white ml-2" />
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{game.description}</p>
                  </div>
                  <span className="mt-4 text-sm text-gray-400 italic">Opens in a new tab</span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GamesPage;
