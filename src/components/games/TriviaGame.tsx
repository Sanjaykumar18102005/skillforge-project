import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Target, Award, Clock, Zap } from 'lucide-react';

interface TriviaQuestion {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

interface TriviaGameProps {
  onComplete: (score: number) => void;
}

const TriviaGame: React.FC<TriviaGameProps> = ({ onComplete }) => {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showResult, setShowResult] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !showResult && !gameCompleted && !loading) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeUp();
    }
  }, [timeLeft, showResult, gameCompleted, loading]);

  const fetchQuestions = async () => {
    try {
      const response = await fetch('https://opentdb.com/api.php?amount=10&type=multiple&difficulty=medium');
      const data = await response.json();
      
      if (data.results) {
        setQuestions(data.results);
        setLoading(false);
      }
    } catch (error) {
      console.error('Failed to fetch questions:', error);
      // Fallback questions if API fails
      setQuestions([
        {
          category: "General Knowledge",
          type: "multiple",
          difficulty: "medium",
          question: "What is the capital of France?",
          correct_answer: "Paris",
          incorrect_answers: ["London", "Berlin", "Madrid"]
        }
      ]);
      setLoading(false);
    }
  };

  const handleTimeUp = () => {
    setHealth(Math.max(0, health - 20));
    setStreak(0);
    if (health <= 20) {
      setGameCompleted(true);
      onComplete(score);
    } else {
      setShowResult(true);
      setTimeout(nextQuestion, 2000);
    }
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer || !questions[currentQuestion]) return;

    const isCorrect = selectedAnswer === questions[currentQuestion].correct_answer;
    
    if (isCorrect) {
      const basePoints = 100;
      const timeBonus = timeLeft * 2;
      const streakBonus = streak * 10;
      const totalPoints = basePoints + timeBonus + streakBonus;
      
      setScore(score + totalPoints);
      setStreak(streak + 1);
    } else {
      setHealth(Math.max(0, health - 15));
      setStreak(0);
      
      if (health <= 15) {
        setGameCompleted(true);
        onComplete(score);
        return;
      }
    }

    setShowResult(true);
    setTimeout(nextQuestion, 3000);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
      setShowResult(false);
    } else {
      setGameCompleted(true);
      onComplete(score + health);
    }
  };

  const shuffleAnswers = (question: TriviaQuestion) => {
    const answers = [...question.incorrect_answers, question.correct_answer];
    return answers.sort(() => Math.random() - 0.5);
  };

  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-red-950 via-gray-900 to-orange-950 min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full"
        />
        <p className="text-white text-xl ml-4">Loading Combat Arena...</p>
      </div>
    );
  }

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-red-950 via-gray-900 to-orange-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Award className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            Combat Complete!
          </h2>
          <p className="text-2xl mb-4">Final Score: {score}</p>
          <p className="text-gray-300">You've proven yourself in the Knowledge Arena!</p>
        </div>
      </motion.div>
    );
  }

  if (!questions[currentQuestion]) return null;

  const currentQ = questions[currentQuestion];
  const answers = shuffleAnswers(currentQ);

  return (
    <div className="bg-gradient-to-br from-red-950 via-gray-900 to-orange-950 min-h-screen p-6 relative">
      {/* Battle HUD */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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

        <div className="bg-black/60 p-4 rounded-lg border border-yellow-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-yellow-400 font-bold">Score</span>
            <span className="text-white">{score}</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-blue-500/30">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <span className="text-white">{timeLeft}s</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-white">Streak: {streak}</span>
          </div>
        </div>
      </div>

      {/* Question Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20 mb-6"
      >
        <div className="flex items-center mb-4">
          <Swords className="w-6 h-6 text-orange-400 mr-2" />
          <h2 className="text-xl font-bold text-white">Combat Question {currentQuestion + 1}/{questions.length}</h2>
        </div>
        
        <div className="bg-orange-900/40 p-4 rounded-lg border border-orange-500/30 mb-4">
          <span className="text-orange-300 text-sm font-semibold">{decodeHtml(currentQ.category)}</span>
        </div>
        
        <p className="text-gray-200 text-lg leading-relaxed">{decodeHtml(currentQ.question)}</p>
      </motion.div>

      {/* Answer Options */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-4 mb-6"
      >
        {answers.map((answer, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedAnswer(answer)}
            disabled={showResult}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
              selectedAnswer === answer
                ? 'bg-orange-900/60 border-orange-400 text-orange-200'
                : 'bg-gray-800/60 border-gray-600 text-gray-200 hover:border-gray-400 hover:bg-gray-700/60'
            } ${showResult ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-orange-500/20'}`}
          >
            <span className="font-bold text-lg">{String.fromCharCode(65 + index)}.</span> {decodeHtml(answer)}
          </motion.button>
        ))}
      </motion.div>

      {/* Submit Button */}
      {!showResult && (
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
            disabled={!selectedAnswer}
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 text-lg flex items-center space-x-2"
          >
            <Target className="w-5 h-5" />
            <span>Attack!</span>
          </motion.button>
        </motion.div>
      )}

      {/* Result Display */}
      <AnimatePresence>
        {showResult && (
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
            <div className="text-center">
              {selectedAnswer === currentQ.correct_answer ? (
                <div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="text-6xl mb-2"
                  >
                    ⚔️
                  </motion.div>
                  <h3 className="text-2xl font-bold text-green-300">Critical Hit!</h3>
                  <p className="text-green-200">Streak: {streak}</p>
                </div>
              ) : (
                <div>
                  <motion.div
                    animate={{ x: [0, -10, 10, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="text-6xl mb-2"
                  >
                    💥
                  </motion.div>
                  <h3 className="text-2xl font-bold text-red-300">You've Been Hit!</h3>
                  <p className="text-red-200">Correct: {decodeHtml(currentQ.correct_answer)}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TriviaGame;