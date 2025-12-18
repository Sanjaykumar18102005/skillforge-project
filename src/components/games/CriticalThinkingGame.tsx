import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Skull, Target, Award, Clock, AlertTriangle } from 'lucide-react';

interface LogicQuestion {
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  difficulty: string;
  category: string;
}

interface CriticalThinkingGameProps {
  onComplete: (score: number) => void;
}

const CriticalThinkingGame: React.FC<CriticalThinkingGameProps> = ({ onComplete }) => {
  const [questions, setQuestions] = useState<LogicQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [timeLeft, setTimeLeft] = useState(45);
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [zombiesDefeated, setZombiesDefeated] = useState(0);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  // Enhanced fallback questions with zombie survival scenarios
  const fallbackQuestions: LogicQuestion[] = [
    {
      question: "🧟 ZOMBIE APOCALYPSE: You're trapped in a laboratory. Three doors: Door A has 'Safe Exit' sign, Door B has zombie scratches, Door C is unmarked. Which demonstrates critical thinking?",
      options: ["Door A - Trust the obvious sign", "Door B - Zombies might have left", "Door C - Unknown variables are safer", "Break through the wall instead"],
      correct_answer: "Door C - Unknown variables are safer",
      explanation: "Critical thinking involves questioning obvious solutions. Door A could be a trap, Door B shows clear danger. Door C requires analysis of unknown variables.",
      difficulty: "medium",
      category: "Logic & Reasoning"
    },
    {
      question: "🧟 RESOURCE MANAGEMENT: Your group has 2 med kits, 1 weapon, 3 food rations. 4 injured people, 2 healthy. What's the most logical distribution strategy?",
      options: ["Give both med kits to most injured", "Treat the least injured first", "Save supplies for healthy people", "Use everything immediately"],
      correct_answer: "Treat the least injured first",
      explanation: "Critical thinking prioritizes overall group survival. Treating those most likely to recover quickly creates more capable group members.",
      difficulty: "hard",
      category: "Strategic Thinking"
    },
    {
      question: "🧟 PATTERN ANALYSIS: Zombies avoid electromagnetic interference and are less active at dawn. What's the optimal supply run strategy?",
      options: ["Go during peak zombie hours for speed", "Use electromagnetic devices as shields only", "Combine dawn timing with interference zones", "Ignore patterns and go randomly"],
      correct_answer: "Combine dawn timing with interference zones",
      explanation: "Advanced critical thinking combines multiple observed patterns to maximize safety through strategic planning.",
      difficulty: "hard",
      category: "Pattern Recognition"
    },
    {
      question: "🧟 LOGICAL DEDUCTION: A zombie outbreak started in Building A. Buildings B and C are connected to A by tunnels. Building D is isolated. Where is safest?",
      options: ["Building B - Closest to help", "Building C - Has multiple exits", "Building D - Completely isolated", "Stay in Building A - Know the layout"],
      correct_answer: "Building D - Completely isolated",
      explanation: "Logical deduction eliminates connected variables. Isolation removes the transmission pathway entirely.",
      difficulty: "medium",
      category: "Deductive Reasoning"
    },
    {
      question: "🧟 PROBABILITY ASSESSMENT: You find 3 vehicles: 50% fuel sports car, 80% fuel truck, 30% fuel motorcycle. Which offers best survival odds?",
      options: ["Sports car - Speed is crucial", "Truck - Most protection and fuel", "Motorcycle - Most maneuverable", "Walk - Vehicles attract attention"],
      correct_answer: "Truck - Most protection and fuel",
      explanation: "Critical thinking weighs multiple factors: protection, fuel efficiency, cargo capacity, and durability over pure speed.",
      difficulty: "medium",
      category: "Risk Assessment"
    }
  ];

  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !showExplanation && !gameCompleted && !loading) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showExplanation) {
      handleTimeUp();
    }
  }, [timeLeft, showExplanation, gameCompleted, loading]);

  const fetchQuestions = async () => {
    try {
      // Try multiple APIs for variety and critical thinking questions
      const responses = await Promise.allSettled([
        fetch('https://opentdb.com/api.php?amount=8&category=9&difficulty=medium&type=multiple'), // General Knowledge
        fetch('https://opentdb.com/api.php?amount=5&category=19&difficulty=hard&type=multiple'), // Science & Math
        fetch('https://opentdb.com/api.php?amount=5&category=22&difficulty=medium&type=multiple'), // Geography
      ]);

      let allQuestions: LogicQuestion[] = [];

      for (const response of responses) {
        if (response.status === 'fulfilled') {
          try {
            const data = await response.value.json();
            if (data.results && data.results.length > 0) {
              const formattedQuestions = data.results.map((q: any) => ({
                question: `🧟 ZOMBIE SURVIVAL LOGIC: ${decodeHtml(q.question)} - Apply critical thinking for survival:`,
                options: [...q.incorrect_answers.map(decodeHtml), decodeHtml(q.correct_answer)].sort(() => Math.random() - 0.5),
                correct_answer: decodeHtml(q.correct_answer),
                explanation: `Critical Analysis: This demonstrates logical reasoning and evidence-based decision making essential for survival scenarios.`,
                difficulty: q.difficulty,
                category: decodeHtml(q.category)
              }));
              allQuestions = [...allQuestions, ...formattedQuestions];
            }
          } catch (jsonError) {
            console.warn('Failed to parse JSON from API response:', jsonError);
          }
        }
      }

      // Mix API questions with custom survival scenarios
      if (allQuestions.length > 0) {
        const mixedQuestions = [...allQuestions.slice(0, 6), ...fallbackQuestions.slice(0, 4)];
        setQuestions(mixedQuestions.sort(() => Math.random() - 0.5).slice(0, 8));
      } else {
        setQuestions(fallbackQuestions);
      }
    } catch (error) {
      console.error('Failed to fetch questions:', error);
      setQuestions(fallbackQuestions);
    } finally {
      setLoading(false);
    }
  };

  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const handleTimeUp = () => {
    setHealth(Math.max(0, health - 25));
    setStreak(0);
    if (health <= 25) {
      setGameCompleted(true);
      onComplete(score);
    } else {
      setShowExplanation(true);
      setTimeout(nextQuestion, 3000);
    }
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null || !questions[currentQuestion]) return;

    const currentQ = questions[currentQuestion];
    const isCorrect = selectedAnswer === currentQ.correct_answer;
    
    if (isCorrect) {
      const basePoints = currentQ.difficulty === 'hard' ? 150 : 
                        currentQ.difficulty === 'medium' ? 100 : 75;
      const timeBonus = timeLeft * 2;
      const streakBonus = streak * 25;
      const totalPoints = basePoints + timeBonus + streakBonus;
      
      setScore(score + totalPoints);
      setZombiesDefeated(zombiesDefeated + 1);
      setStreak(streak + 1);
    } else {
      setHealth(Math.max(0, health - 20));
      setStreak(0);
      
      if (health <= 20) {
        setGameCompleted(true);
        onComplete(score);
        return;
      }
    }

    setShowExplanation(true);
    setTimeout(nextQuestion, 4000);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(45);
      setShowExplanation(false);
    } else {
      setGameCompleted(true);
      onComplete(score + health + (streak * 50));
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full"
        />
        <p className="text-white text-xl ml-4">Loading Survival Scenarios...</p>
      </div>
    );
  }

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Award className="w-20 h-20 text-green-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Critical Thinking Mastery!
          </h2>
          <div className="space-y-2 mb-6">
            <p className="text-2xl">Final Score: {score}</p>
            <p className="text-xl text-green-300">Logic Zombies Defeated: {zombiesDefeated}</p>
            <p className="text-xl text-yellow-300">Max Reasoning Streak: {streak}</p>
          </div>
          <p className="text-gray-300">You've proven your critical thinking skills in the apocalypse!</p>
        </div>
      </motion.div>
    );
  }

  if (!questions[currentQuestion]) return null;

  const currentQ = questions[currentQuestion];

  return (
    <div className="bg-gradient-to-br from-green-950 via-gray-900 to-red-950 min-h-screen p-6 relative overflow-hidden">
      {/* Zombie particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500/40 rounded-full"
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
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Game HUD */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-black/60 p-4 rounded-lg border border-red-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-400 font-bold">Health</span>
            <span className="text-white">{health}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-red-500 to-red-700 h-3 rounded-full"
              animate={{ width: `${health}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-green-500/30">
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-green-400" />
            <span className="text-white font-bold">Score: {score}</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-yellow-500/30">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-bold">Time: {timeLeft}s</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-blue-500/30">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-blue-400" />
            <span className="text-white font-bold">Streak: {streak}</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
          <span className="text-purple-300">Wave {currentQuestion + 1}/{questions.length}</span>
        </div>
      </div>

      {/* Enemy Display */}
      <motion.div
        className="relative z-10 mb-6 bg-black/80 p-4 rounded-lg border border-red-500/30 text-center"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Skull className="w-12 h-12 text-red-400 mx-auto mb-2" />
        <h3 className="text-xl font-bold text-red-300">Logic Zombie</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          currentQ.difficulty === 'hard' ? 'bg-red-900/60 text-red-300' :
          currentQ.difficulty === 'medium' ? 'bg-yellow-900/60 text-yellow-300' :
          'bg-green-900/60 text-green-300'
        }`}>
          {currentQ.difficulty.toUpperCase()} THREAT
        </span>
      </motion.div>

      {/* Question */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20 mb-6"
      >
        <div className="flex items-center mb-4">
          <AlertTriangle className="w-6 h-6 text-orange-400 mr-2" />
          <h3 className="text-xl font-bold text-orange-300">Critical Thinking Challenge</h3>
        </div>
        
        <div className="bg-orange-900/40 p-4 rounded-lg border border-orange-500/30 mb-3">
          <p className="text-orange-200 font-semibold leading-relaxed">{currentQ.question}</p>
        </div>
        
        <div className="text-sm text-gray-400">
          Category: {currentQ.category} | Difficulty: {currentQ.difficulty}
        </div>
      </motion.div>

      {/* Answer Options */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-4 mb-6"
      >
        {currentQ.options.map((option, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedAnswer(option)}
            disabled={showExplanation}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
              selectedAnswer === option
                ? 'bg-blue-900/60 border-blue-400 text-blue-200'
                : 'bg-gray-800/60 border-gray-600 text-gray-200 hover:border-gray-400 hover:bg-gray-700/60'
            } ${showExplanation ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-blue-500/20'}`}
          >
            <span className="font-bold text-lg">{String.fromCharCode(65 + index)}.</span> {option}
          </motion.button>
        ))}
      </motion.div>

      {/* Submit Button */}
      {!showExplanation && (
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAnswerSubmit}
            disabled={selectedAnswer === null}
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 text-lg"
          >
            Apply Logic
          </motion.button>
        </motion.div>
      )}

      {/* Explanation */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`bg-black/90 backdrop-blur-sm rounded-xl p-6 border-2 ${
              selectedAnswer === currentQ.correct_answer
                ? 'border-green-500/50 bg-green-900/20'
                : 'border-red-500/50 bg-red-900/20'
            }`}
          >
            <div className="text-center mb-4">
              {selectedAnswer === currentQ.correct_answer ? (
                <div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="text-6xl mb-2"
                  >
                    🧠
                  </motion.div>
                  <h3 className="text-2xl font-bold text-green-300">Logic Zombie Defeated!</h3>
                  <p className="text-green-200">Critical Thinking Streak: {streak}</p>
                </div>
              ) : (
                <div>
                  <motion.div
                    animate={{ x: [0, -10, 10, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="text-6xl mb-2"
                  >
                    💀
                  </motion.div>
                  <h3 className="text-2xl font-bold text-red-300">Logic Failed!</h3>
                </div>
              )}
            </div>
            
            <div className="bg-gray-900/60 p-4 rounded-lg border border-gray-600/30">
              <h4 className="text-yellow-300 font-bold mb-2">Critical Analysis:</h4>
              <p className="text-gray-200 leading-relaxed">{currentQ.explanation}</p>
              <p className="text-cyan-300 mt-2">Correct Answer: {currentQ.correct_answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CriticalThinkingGame;