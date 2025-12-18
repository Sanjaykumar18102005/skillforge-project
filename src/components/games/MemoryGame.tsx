import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Eye, Award, Clock, Zap } from 'lucide-react';

interface MemoryCard {
  id: number;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryGameProps {
  onComplete: (score: number) => void;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onComplete }) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [level, setLevel] = useState(1);
  const [health, setHealth] = useState(100);
  const [streak, setStreak] = useState(0);

  const zombieSymbols = ['🧟', '💀', '🩸', '🔫', '💊', '🧪', '⚗️', '🔬', '🦠', '☣️', '⚡', '🔥'];

  useEffect(() => {
    if (gameStarted) {
      initializeGame();
    }
  }, [gameStarted, level]);

  useEffect(() => {
    if (gameStarted && timeLeft > 0 && !gameCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameStarted, gameCompleted]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      const firstCard = cards.find(card => card.id === first);
      const secondCard = cards.find(card => card.id === second);

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isMatched: true }
              : card
          ));
          setMatchedPairs(prev => prev + 1);
          setStreak(prev => prev + 1);
          
          const matchBonus = 100 + (streak * 20);
          setScore(prev => prev + matchBonus);
          
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
          setStreak(0);
          setHealth(prev => Math.max(0, prev - 5));
          
          if (health <= 5) {
            endGame();
          }
        }, 1000);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedCards, cards, streak, health]);

  useEffect(() => {
    const totalPairs = (4 + level) * 2 / 2; // Pairs needed for current level
    if (matchedPairs === totalPairs && gameStarted) {
      // Level completed
      const levelBonus = level * 500;
      const timeBonus = timeLeft * 10;
      setScore(prev => prev + levelBonus + timeBonus);
      
      if (level < 3) {
        setLevel(prev => prev + 1);
        setMatchedPairs(0);
        setMoves(0);
        setTimeLeft(120);
        setHealth(100);
      } else {
        endGame();
      }
    }
  }, [matchedPairs, level, gameStarted, timeLeft]);

  const initializeGame = () => {
    const numPairs = 4 + level; // Increasing difficulty
    const selectedSymbols = zombieSymbols.slice(0, numPairs);
    const gameCards: MemoryCard[] = [];
    
    selectedSymbols.forEach((symbol, index) => {
      gameCards.push(
        { id: index * 2, symbol, isFlipped: false, isMatched: false },
        { id: index * 2 + 1, symbol, isFlipped: false, isMatched: false }
      );
    });
    
    // Shuffle cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
  };

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setMoves(0);
    setMatchedPairs(0);
    setLevel(1);
    setHealth(100);
    setStreak(0);
    setTimeLeft(120);
  };

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || flippedCards.includes(cardId)) return;
    
    const card = cards.find(c => c.id === cardId);
    if (card?.isMatched) return;

    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));
    
    setFlippedCards(prev => [...prev, cardId]);
  };

  const endGame = () => {
    setGameCompleted(true);
    const finalScore = score + (health * 5) + (streak * 50);
    onComplete(finalScore);
  };

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Award className="w-20 h-20 text-green-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-red-500 bg-clip-text text-transparent">
            Laboratory Escaped!
          </h2>
          <div className="space-y-2 mb-6">
            <p className="text-2xl">Final Score: {score}</p>
            <p className="text-xl text-green-300">Level Reached: {level}</p>
            <p className="text-xl text-blue-300">Total Moves: {moves}</p>
          </div>
          <p className="text-gray-300">You've survived the memory trials of the zombie lab!</p>
        </div>
      </motion.div>
    );
  }

  if (!gameStarted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen flex items-center justify-center"
      >
        <div className="bg-black/80 backdrop-blur-sm rounded-xl p-8 border border-green-500/20 text-center">
          <Brain className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Neural Network Laboratory</h2>
          <p className="text-gray-300 mb-6">Match the patterns to survive the zombie-infested lab</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Enter Laboratory
          </motion.button>
        </div>
      </motion.div>
    );
  }

  const gridCols = level === 1 ? 'grid-cols-4' : level === 2 ? 'grid-cols-5' : 'grid-cols-6';

  return (
    <div className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen p-6 relative overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-400/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Stats HUD */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-black/60 p-4 rounded-lg border border-red-500/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-400 font-bold">Health</span>
              <span className="text-white">{health}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-red-500 to-red-700 h-2 rounded-full"
                animate={{ width: `${health}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="bg-black/60 p-4 rounded-lg border border-green-500/30">
            <div className="flex items-center space-x-2">
              <Eye className="w-5 h-5 text-green-400" />
              <span className="text-white font-bold">Level {level}</span>
            </div>
          </div>

          <div className="bg-black/60 p-4 rounded-lg border border-blue-500/30">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-white font-bold">{timeLeft}s</span>
            </div>
          </div>

          <div className="bg-black/60 p-4 rounded-lg border border-yellow-500/30">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-bold">Streak: {streak}</span>
            </div>
          </div>

          <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
            <span className="text-purple-400 font-bold">Score: {score}</span>
          </div>
        </div>

        {/* Game Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/80 backdrop-blur-sm rounded-xl p-4 border border-green-500/20 mb-6 text-center"
        >
          <h3 className="text-xl font-bold text-green-300 mb-2">Laboratory Level {level}</h3>
          <p className="text-gray-300">Matches: {matchedPairs} | Moves: {moves}</p>
        </motion.div>

        {/* Memory Cards Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`grid ${gridCols} gap-4 max-w-4xl mx-auto`}
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                card.isMatched 
                  ? 'bg-green-900/60 border-green-400 cursor-not-allowed' 
                  : card.isFlipped 
                    ? 'bg-gray-800/80 border-gray-400' 
                    : 'bg-black/60 border-gray-600 hover:border-green-400 hover:shadow-lg hover:shadow-green-500/20'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center text-4xl">
                <AnimatePresence>
                  {(card.isFlipped || card.isMatched) ? (
                    <motion.span
                      initial={{ rotateY: 180, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: 180, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {card.symbol}
                    </motion.span>
                  ) : (
                    <motion.div
                      initial={{ rotateY: 0 }}
                      animate={{ rotateY: 0 }}
                      className="text-green-400 text-2xl"
                    >
                      🧬
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MemoryGame;