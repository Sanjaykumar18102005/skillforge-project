import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Keyboard, Zap, Award, Clock, Target } from 'lucide-react';

interface TypingGameProps {
  onComplete: (score: number) => void;
}

const TypingGame: React.FC<TypingGameProps> = ({ onComplete }) => {
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [errors, setErrors] = useState(0);
  const [totalTyped, setTotalTyped] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

  const cyberpunkTexts = [
    "In the neon-lit streets of Neo Tokyo, hackers battle against corporate overlords in cyberspace.",
    "The matrix glitches as digital phantoms hunt through corrupted data streams and encrypted networks.",
    "Cybernetic implants flicker with malicious code while AI sentinels patrol the virtual wasteland.",
    "Ghost in the shell protocols activate as consciousness merges with the digital realm of shadows.",
    "Neural interfaces spark with electric fury as code warriors defend against viral invasions.",
    "Quantum encryption barriers crumble under the assault of rogue artificial intelligence systems.",
    "Data miners excavate precious information from the depths of the darknet's hidden archives.",
    "Synthetic dreams bleed into reality as the boundary between human and machine dissolves completely."
  ];

  useEffect(() => {
    if (gameStarted && timeLeft > 0 && !gameCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameStarted, gameCompleted]);

  useEffect(() => {
    if (gameStarted && !currentText) {
      const randomText = cyberpunkTexts[Math.floor(Math.random() * cyberpunkTexts.length)];
      setCurrentText(randomText);
    }
  }, [gameStarted]);

  useEffect(() => {
    if (gameStarted && startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
      const wordsTyped = userInput.trim().split(' ').length;
      setWpm(Math.round(wordsTyped / timeElapsed) || 0);
    }
  }, [userInput, startTime, gameStarted]);

  const startGame = () => {
    setGameStarted(true);
    setStartTime(Date.now());
    const randomText = cyberpunkTexts[Math.floor(Math.random() * cyberpunkTexts.length)];
    setCurrentText(randomText);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!gameStarted || gameCompleted) return;

    const value = e.target.value;
    setUserInput(value);
    setTotalTyped(totalTyped + 1);

    // Calculate accuracy
    let correctChars = 0;
    let errorCount = 0;
    
    for (let i = 0; i < value.length; i++) {
      if (i < currentText.length && value[i] === currentText[i]) {
        correctChars++;
      } else {
        errorCount++;
      }
    }
    
    setErrors(errorCount);
    setCurrentIndex(value.length);
    
    if (totalTyped > 0) {
      setAccuracy(Math.round((correctChars / value.length) * 100) || 100);
    }

    // Calculate score
    const baseScore = correctChars * 10;
    const speedBonus = wpm * 2;
    const accuracyBonus = accuracy * 5;
    setScore(baseScore + speedBonus + accuracyBonus);

    // Check if text is completed
    if (value === currentText) {
      const bonusPoints = timeLeft * 10; // Time bonus
      setScore(score + bonusPoints);
      
      // Load next text
      const nextText = cyberpunkTexts[Math.floor(Math.random() * cyberpunkTexts.length)];
      setCurrentText(nextText);
      setUserInput('');
      setCurrentIndex(0);
    }
  };

  const endGame = () => {
    setGameCompleted(true);
    const finalScore = score + (accuracy * 10) + (wpm * 5);
    onComplete(finalScore);
  };

  const getCharacterClass = (index: number) => {
    if (index < userInput.length) {
      return userInput[index] === currentText[index] 
        ? 'text-green-400 bg-green-900/30' 
        : 'text-red-400 bg-red-900/30';
    } else if (index === currentIndex) {
      return 'text-white bg-cyan-500/50 animate-pulse';
    }
    return 'text-gray-400';
  };

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-purple-950 via-gray-900 to-cyan-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Award className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Cyber Speed Mastery!
          </h2>
          <div className="space-y-2 mb-6">
            <p className="text-2xl">Final Score: {score}</p>
            <p className="text-xl text-cyan-300">WPM: {wpm}</p>
            <p className="text-xl text-green-300">Accuracy: {accuracy}%</p>
          </div>
          <p className="text-gray-300">You've conquered the digital realm with lightning speed!</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-950 via-gray-900 to-cyan-950 min-h-screen p-6 relative overflow-hidden">
      {/* Cyber particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {!gameStarted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center min-h-screen"
        >
          <div className="bg-black/80 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/20 text-center">
            <Keyboard className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Cyber Speed Challenge</h2>
            <p className="text-gray-300 mb-6">Test your typing speed in the digital wasteland</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
            >
              Enter Cyberspace
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <div className="relative z-10">
          {/* Stats HUD */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-black/60 p-4 rounded-lg border border-cyan-500/30">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                <span className="text-white font-bold">{timeLeft}s</span>
              </div>
            </div>
            
            <div className="bg-black/60 p-4 rounded-lg border border-green-500/30">
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-green-400" />
                <span className="text-white font-bold">{wpm} WPM</span>
              </div>
            </div>
            
            <div className="bg-black/60 p-4 rounded-lg border border-yellow-500/30">
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-bold">{accuracy}%</span>
              </div>
            </div>
            
            <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
              <span className="text-purple-400 font-bold">Score: {score}</span>
            </div>
          </div>

          {/* Text Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 mb-6"
          >
            <h3 className="text-xl font-bold text-cyan-300 mb-4">Neural Interface Text:</h3>
            <div className="bg-gray-900/60 p-4 rounded-lg border border-gray-600/30 font-mono text-lg leading-relaxed">
              {currentText.split('').map((char, index) => (
                <span key={index} className={getCharacterClass(index)}>
                  {char}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
          >
            <h3 className="text-xl font-bold text-purple-300 mb-4">Type Here:</h3>
            <textarea
              value={userInput}
              onChange={handleInputChange}
              className="w-full h-32 bg-gray-900/80 text-white font-mono text-lg p-4 rounded-lg border border-purple-500/30 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 resize-none"
              placeholder="Start typing to hack the system..."
              disabled={gameCompleted}
            />
            
            <div className="flex justify-between items-center mt-4 text-sm">
              <span className="text-gray-400">
                Progress: {userInput.length}/{currentText.length} characters
              </span>
              <span className="text-red-400">
                Errors: {errors}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default TypingGame;