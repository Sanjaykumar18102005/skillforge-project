import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Swords, Target, Award, Code, Shield } from 'lucide-react';

interface SQLChallenge {
  id: number;
  mission: string;
  description: string;
  schema: string;
  query: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  enemy: string;
}

interface SQLGameProps {
  onComplete: (score: number) => void;
}

const SQLGame: React.FC<SQLGameProps> = ({ onComplete }) => {
  const [challenges, setChallenges] = useState<SQLChallenge[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [feedback, setFeedback] = useState('');
  const [gameCompleted, setGameCompleted] = useState(false);
  const [battlePhase, setBattlePhase] = useState<'planning' | 'combat' | 'result'>('planning');
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  // Enhanced SQL challenges with real-world scenarios
  const sqlChallenges: SQLChallenge[] = [
    {
      id: 1,
      mission: "Database Infiltration",
      description: "Extract all user records from the compromised enemy database to identify their operatives",
      schema: "users(id, username, email, role, created_at)",
      query: "SELECT * FROM users",
      options: [
        "SELECT * FROM users",
        "SELECT username FROM users",
        "SELECT * FROM user",
        "GET ALL FROM users"
      ],
      correctAnswer: "SELECT * FROM users",
      explanation: "SELECT * retrieves all columns from the users table, giving complete intelligence on enemy operatives.",
      difficulty: 'easy',
      enemy: 'Data Goblin'
    },
    {
      id: 2,
      mission: "Elite Target Identification",
      description: "Find all admin users in the system to identify high-value targets for elimination",
      schema: "users(id, username, email, role, created_at)",
      query: "SELECT * FROM users WHERE role = 'admin'",
      options: [
        "SELECT * FROM users WHERE role = 'admin'",
        "SELECT * FROM users WHERE role == 'admin'",
        "SELECT admin FROM users",
        "FIND users WHERE role = admin"
      ],
      correctAnswer: "SELECT * FROM users WHERE role = 'admin'",
      explanation: "WHERE clause filters records. Use single = for comparison in SQL, not == like programming languages.",
      difficulty: 'medium',
      enemy: 'Cyber Orc'
    },
    {
      id: 3,
      mission: "Intelligence Aggregation",
      description: "Count users by role to assess enemy force composition and plan strategic strikes",
      schema: "users(id, username, email, role, created_at)",
      query: "SELECT role, COUNT(*) FROM users GROUP BY role",
      options: [
        "SELECT role, COUNT(*) FROM users GROUP BY role",
        "SELECT COUNT(role) FROM users",
        "SELECT role, COUNT(users) GROUP BY role",
        "COUNT users BY role"
      ],
      correctAnswer: "SELECT role, COUNT(*) FROM users GROUP BY role",
      explanation: "GROUP BY aggregates data by role, COUNT(*) counts rows in each group for strategic intelligence.",
      difficulty: 'hard',
      enemy: 'SQL Dragon'
    },
    {
      id: 4,
      mission: "Recent Activity Surveillance",
      description: "Find users created in the last 30 days to identify new enemy recruits",
      schema: "users(id, username, email, role, created_at)",
      query: "SELECT * FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)",
      options: [
        "SELECT * FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)",
        "SELECT * FROM users WHERE created_at > 30 DAYS",
        "SELECT * FROM users RECENT 30 DAYS",
        "SELECT * FROM users WHERE date > -30"
      ],
      correctAnswer: "SELECT * FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)",
      explanation: "DATE_SUB subtracts intervals from current date. This identifies recently created accounts for surveillance.",
      difficulty: 'hard',
      enemy: 'Temporal Demon'
    },
    {
      id: 5,
      mission: "Cross-Database Intelligence",
      description: "Join user data with their activity logs to build comprehensive enemy profiles",
      schema: "users(id, username, role), activity_logs(user_id, action, timestamp)",
      query: "SELECT u.username, u.role, COUNT(a.action) FROM users u LEFT JOIN activity_logs a ON u.id = a.user_id GROUP BY u.id",
      options: [
        "SELECT u.username, u.role, COUNT(a.action) FROM users u LEFT JOIN activity_logs a ON u.id = a.user_id GROUP BY u.id",
        "SELECT username, role, COUNT(action) FROM users JOIN activity_logs",
        "JOIN users WITH activity_logs ON id = user_id",
        "SELECT * FROM users, activity_logs WHERE id = user_id"
      ],
      correctAnswer: "SELECT u.username, u.role, COUNT(a.action) FROM users u LEFT JOIN activity_logs a ON u.id = a.user_id GROUP BY u.id",
      explanation: "LEFT JOIN ensures all users are included even without activity. Aliases (u, a) simplify complex queries.",
      difficulty: 'hard',
      enemy: 'Database Overlord'
    },
    {
      id: 6,
      mission: "Data Corruption Detection",
      description: "Find users with NULL email addresses indicating database corruption or infiltration",
      schema: "users(id, username, email, role, created_at)",
      query: "SELECT * FROM users WHERE email IS NULL",
      options: [
        "SELECT * FROM users WHERE email IS NULL",
        "SELECT * FROM users WHERE email = NULL",
        "SELECT * FROM users WHERE email == ''",
        "SELECT * FROM users WHERE email EMPTY"
      ],
      correctAnswer: "SELECT * FROM users WHERE email IS NULL",
      explanation: "Use IS NULL to check for NULL values, not = NULL. This identifies corrupted or incomplete records.",
      difficulty: 'medium',
      enemy: 'Corruption Wraith'
    }
  ];

  useEffect(() => {
    // Simulate API loading and set challenges
    const loadChallenges = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In a real scenario, you might fetch from a SQL learning API
        // For now, we'll use our enhanced static challenges
        setChallenges(sqlChallenges);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load SQL challenges:', error);
        setChallenges(sqlChallenges);
        setLoading(false);
      }
    };

    loadChallenges();
  }, []);

  const executeQuery = () => {
    if (!selectedAnswer || !challenges[currentChallenge]) return;

    setBattlePhase('combat');
    
    setTimeout(() => {
      const currentQ = challenges[currentChallenge];
      const isCorrect = selectedAnswer === currentQ.correctAnswer;
      
      if (isCorrect) {
        const baseDamage = currentQ.difficulty === 'hard' ? 60 : 
                          currentQ.difficulty === 'medium' ? 40 : 30;
        const streakBonus = streak * 10;
        const totalDamage = baseDamage + streakBonus;
        
        setEnemyHealth(Math.max(0, enemyHealth - totalDamage));
        setScore(score + (totalDamage * 15));
        setStreak(streak + 1);
        setFeedback(`🗡️ Critical Hit! Query executed perfectly! Damage: ${totalDamage}`);
      } else {
        const damageTaken = 25;
        setHealth(Math.max(0, health - damageTaken));
        setStreak(0);
        setFeedback('💥 Query Failed! The database demon counterattacked!');
        
        if (health <= damageTaken) {
          setGameCompleted(true);
          onComplete(score);
          return;
        }
      }
      
      setBattlePhase('result');
      
      setTimeout(() => {
        if (enemyHealth <= 0 || isCorrect) {
          nextChallenge();
        } else {
          setBattlePhase('planning');
          setSelectedAnswer(null);
        }
      }, 3000);
    }, 2000);
  };

  const nextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      setEnemyHealth(100);
      setBattlePhase('planning');
      setSelectedAnswer(null);
      setFeedback('');
    } else {
      setGameCompleted(true);
      onComplete(score + health + (streak * 100));
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-red-950 via-gray-900 to-purple-950 min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full"
        />
        <p className="text-white text-xl ml-4">Loading Database Combat Arena...</p>
      </div>
    );
  }

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-red-950 via-gray-900 to-purple-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Award className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Database Mastery Achieved!
          </h2>
          <div className="space-y-2 mb-6">
            <p className="text-2xl">Final Score: {score}</p>
            <p className="text-xl text-red-300">Demons Defeated: {currentChallenge + 1}</p>
            <p className="text-xl text-yellow-300">Max Query Streak: {streak}</p>
          </div>
          <p className="text-gray-300">You've proven yourself as a true SQL warrior!</p>
        </div>
      </motion.div>
    );
  }

  if (!challenges[currentChallenge]) return null;

  const currentMission = challenges[currentChallenge];

  return (
    <div className="bg-gradient-to-br from-red-950 via-gray-900 to-purple-950 min-h-screen p-6 relative">
      {/* Battle HUD */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-black/60 p-4 rounded-lg border border-blue-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-400 font-bold">Your Health</span>
            <span className="text-white">{health}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-3 rounded-full"
              animate={{ width: `${health}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-red-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-400 font-bold">{currentMission.enemy}</span>
            <span className="text-white">{enemyHealth}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-red-500 to-red-700 h-3 rounded-full"
              animate={{ width: `${enemyHealth}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-yellow-500/30">
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-bold">Score: {score}</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-purple-400" />
            <span className="text-white font-bold">Streak: {streak}</span>
          </div>
        </div>
      </div>

      {/* Mission Briefing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20 mb-6"
      >
        <div className="flex items-center mb-4">
          <Swords className="w-6 h-6 text-orange-400 mr-2" />
          <h2 className="text-2xl font-bold text-white">{currentMission.mission}</h2>
          <span className={`ml-auto px-3 py-1 rounded-full text-xs font-bold ${
            currentMission.difficulty === 'hard' ? 'bg-red-900/60 text-red-300' :
            currentMission.difficulty === 'medium' ? 'bg-yellow-900/60 text-yellow-300' :
            'bg-green-900/60 text-green-300'
          }`}>
            {currentMission.difficulty.toUpperCase()}
          </span>
        </div>
        
        <p className="text-gray-200 text-lg mb-4">{currentMission.description}</p>
        
        <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-600">
          <span className="text-purple-300 text-sm font-mono">Schema: {currentMission.schema}</span>
        </div>
      </motion.div>

      {/* Query Challenge */}
      <motion.div
        className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-green-500/20 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center mb-4">
          <Database className="w-6 h-6 text-green-400 mr-2" />
          <h3 className="text-xl font-bold text-white">SQL Combat Query</h3>
        </div>
        
        <div className="space-y-4">
          {currentMission.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02, x: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedAnswer(option)}
              disabled={battlePhase !== 'planning'}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                selectedAnswer === option
                  ? 'bg-green-900/60 border-green-400 text-green-200'
                  : 'bg-gray-800/60 border-gray-600 text-gray-200 hover:border-gray-400 hover:bg-gray-700/60'
              } ${battlePhase !== 'planning' ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-green-500/20'}`}
            >
              <div className="flex items-center space-x-3">
                <Code className="w-5 h-5 text-green-400" />
                <span className="font-mono text-lg">{option}</span>
              </div>
            </motion.button>
          ))}
        </div>
        
        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={executeQuery}
            disabled={battlePhase !== 'planning' || !selectedAnswer}
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center space-x-2"
          >
            <Target className="w-5 h-5" />
            <span>Execute Query</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Battle Animation */}
      <AnimatePresence>
        {battlePhase === 'combat' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-500/20 z-20 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-2xl font-bold text-white">Executing Query...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`bg-black/90 backdrop-blur-sm rounded-xl p-6 border-2 ${
              feedback.includes('Critical Hit') 
                ? 'border-green-500/50 bg-green-900/20'
                : 'border-red-500/50 bg-red-900/20'
            }`}
          >
            <div className="text-center">
              <p className="text-white font-bold text-xl">{feedback}</p>
              {battlePhase === 'result' && challenges[currentChallenge] && (
                <div className="mt-4 bg-gray-900/60 p-4 rounded-lg border border-gray-600/30">
                  <h4 className="text-yellow-300 font-bold mb-2">Query Analysis:</h4>
                  <p className="text-gray-200 leading-relaxed">{challenges[currentChallenge].explanation}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SQLGame;