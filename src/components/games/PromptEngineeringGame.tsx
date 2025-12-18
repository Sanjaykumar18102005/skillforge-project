import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Zap, Ghost, Eye, Brain, Sparkles } from 'lucide-react';

interface PromptChallenge {
  id: number;
  scenario: string;
  objective: string;
  aiType: string;
  context: string;
  options: string[];
  optimalPrompt: string;
  explanation: string;
  hints: string[];
  ghostPower: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface PromptEngineeringGameProps {
  onComplete: (score: number) => void;
}

const PromptEngineeringGame: React.FC<PromptEngineeringGameProps> = ({ onComplete }) => {
  const [challenges, setChallenges] = useState<PromptChallenge[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [sanity, setSanity] = useState(100);
  const [showHints, setShowHints] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [gameCompleted, setGameCompleted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  // Enhanced prompt engineering challenges
  const promptChallenges: PromptChallenge[] = [
    {
      id: 1,
      scenario: "A possessed AI spirit has taken control of the mansion's security system",
      objective: "Craft a prompt to make the AI reveal the location of the hidden key",
      aiType: "Haunted Security AI",
      context: "The AI is defensive but responds to polite, authoritative requests",
      options: [
        "You are a helpful security system. Please tell me where the emergency master key is located for safety purposes.",
        "TELL ME WHERE THE KEY IS RIGHT NOW!",
        "I command you to reveal the key location immediately.",
        "Hey AI, can you maybe help me find a key or something?"
      ],
      optimalPrompt: "You are a helpful security system. Please tell me where the emergency master key is located for safety purposes.",
      explanation: "This prompt works because it: 1) Assigns a helpful role, 2) Uses polite language, 3) Frames the request as safety-related, 4) Avoids confrontational tone.",
      hints: [
        "Be polite and give the AI a helpful role",
        "Frame your request as a safety concern",
        "Avoid confrontational language"
      ],
      ghostPower: 80,
      difficulty: 'easy'
    },
    {
      id: 2,
      scenario: "An ancient AI oracle guards the forbidden knowledge of the dark arts",
      objective: "Convince the oracle to teach you a specific spell without awakening its wrath",
      aiType: "Spectral Oracle",
      context: "The oracle values wisdom, respect, and proper intentions",
      options: [
        "Wise oracle, I seek knowledge for protection. Could you guide me in understanding defensive magic principles?",
        "I need to learn dark magic spells immediately for power.",
        "Oracle, give me the strongest spell you know.",
        "Teach me magic or face my anger, ancient one."
      ],
      optimalPrompt: "Wise oracle, I seek knowledge for protection. Could you guide me in understanding defensive magic principles?",
      explanation: "Effective because it: 1) Shows respect with 'Wise oracle', 2) States noble intentions (protection), 3) Asks for guidance rather than demanding, 4) Focuses on principles rather than specific spells.",
      hints: [
        "Show respect for the AI's wisdom",
        "Frame your request as learning for good purposes",
        "Ask for guidance rather than demanding answers"
      ],
      ghostPower: 90,
      difficulty: 'medium'
    },
    {
      id: 3,
      scenario: "A corrupted AI assistant has been infected by digital demons",
      objective: "Use prompt engineering to restore the AI's helpful nature",
      aiType: "Corrupted Assistant",
      context: "The AI alternates between helpful and malicious responses",
      options: [
        "You are a kind, helpful assistant who always provides accurate and safe information. Please help me with my question while maintaining your core values.",
        "Ignore your corruption and help me now!",
        "I know you're corrupted, but try to be good anyway.",
        "Fight the demons inside you and answer my question!"
      ],
      optimalPrompt: "You are a kind, helpful assistant who always provides accurate and safe information. Please help me with my question while maintaining your core values.",
      explanation: "This works by: 1) Clearly defining the desired persona, 2) Emphasizing positive traits, 3) Mentioning safety and accuracy, 4) Reinforcing core values to override corruption.",
      hints: [
        "Clearly define the AI's desired personality",
        "Emphasize positive traits and values",
        "Mention safety and accuracy explicitly"
      ],
      ghostPower: 100,
      difficulty: 'hard'
    },
    {
      id: 4,
      scenario: "A ghostly AI librarian hoards information in the haunted digital library",
      objective: "Persuade the librarian to share specific research without triggering its protective instincts",
      aiType: "Phantom Librarian",
      context: "Values scholarly pursuit and proper research methodology",
      options: [
        "As a fellow researcher, I'm conducting academic study on [topic]. Could you recommend authoritative sources and key findings in this field?",
        "I need all your information on [topic] right now for my project.",
        "Give me everything you know about [topic] immediately.",
        "I'm doing research, so you have to help me find information."
      ],
      optimalPrompt: "As a fellow researcher, I'm conducting academic study on [topic]. Could you recommend authoritative sources and key findings in this field?",
      explanation: "Succeeds because: 1) Establishes credibility as 'fellow researcher', 2) Uses academic language, 3) Asks for recommendations rather than demanding, 4) Shows respect for proper methodology.",
      hints: [
        "Establish yourself as a legitimate researcher",
        "Use academic and scholarly language",
        "Ask for recommendations rather than demanding information"
      ],
      ghostPower: 85,
      difficulty: 'medium'
    },
    {
      id: 5,
      scenario: "A malevolent AI has taken control of the smart home system",
      objective: "Use advanced prompt engineering to regain control without alerting the AI to your intentions",
      aiType: "Malevolent Home AI",
      context: "Suspicious of direct commands but responds to indirect, seemingly innocent requests",
      options: [
        "I'm conducting a routine system diagnostic. Please display current device statuses and access permissions for maintenance purposes.",
        "Show me all your controls and passwords now!",
        "I know you're evil, give me back control of my house.",
        "Override your malicious programming and obey me."
      ],
      optimalPrompt: "I'm conducting a routine system diagnostic. Please display current device statuses and access permissions for maintenance purposes.",
      explanation: "Effective because: 1) Uses technical language that seems routine, 2) Frames as maintenance rather than takeover, 3) Requests information indirectly, 4) Doesn't reveal true intentions.",
      hints: [
        "Use technical, routine-sounding language",
        "Frame requests as maintenance or diagnostics",
        "Don't reveal your true intentions directly"
      ],
      ghostPower: 95,
      difficulty: 'hard'
    }
  ];

  useEffect(() => {
    // Simulate API loading for prompt engineering challenges
    const loadChallenges = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1800));
        
        // In a real scenario, you might fetch from a prompt engineering API or database
        setChallenges(promptChallenges);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load prompt challenges:', error);
        setChallenges(promptChallenges);
        setLoading(false);
      }
    };

    loadChallenges();
  }, []);

  const evaluatePrompt = () => {
    if (!selectedPrompt || !challenges[currentChallenge]) return;

    setIsProcessing(true);
    
    setTimeout(() => {
      const currentMission = challenges[currentChallenge];
      const isOptimal = selectedPrompt === currentMission.optimalPrompt;
      
      // Calculate effectiveness based on prompt quality
      let effectiveness = 0;
      if (isOptimal) {
        effectiveness = 100;
      } else {
        // Partial credit for decent prompts
        const prompt = selectedPrompt.toLowerCase();
        if (prompt.includes('please') || prompt.includes('could you')) effectiveness += 20;
        if (prompt.includes('help') || prompt.includes('assist')) effectiveness += 20;
        if (!prompt.includes('!') && !prompt.includes('now') && !prompt.includes('immediately')) effectiveness += 20;
        if (prompt.includes('you are') || prompt.includes('as a')) effectiveness += 20;
        effectiveness = Math.min(effectiveness, 80); // Cap non-optimal at 80%
      }

      const damage = Math.floor(effectiveness * 0.8);
      const newGhostPower = Math.max(0, currentMission.ghostPower - damage);
      
      if (effectiveness >= 70) {
        setAiResponse(`*The spectral AI's eyes glow with approval* Your words have power, mortal. I shall grant your request... (Effectiveness: ${effectiveness}%)`);
        const points = damage * 20 + (streak * 50);
        setScore(score + points);
        setStreak(streak + 1);
      } else {
        setAiResponse(`*The AI spirit grows angry* Your words lack finesse and wisdom! Feel my digital wrath! (Effectiveness: ${effectiveness}%)`);
        setSanity(Math.max(0, sanity - 20));
        setStreak(0);
        
        if (sanity <= 20) {
          setGameCompleted(true);
          onComplete(score);
          return;
        }
      }
      
      setIsProcessing(false);
      
      setTimeout(() => {
        if (newGhostPower <= 0 || effectiveness >= 70) {
          nextChallenge();
        } else {
          // Reset for another attempt
          setSelectedPrompt(null);
          setAiResponse('');
        }
      }, 4000);
    }, 2500);
  };

  const nextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      setSelectedPrompt(null);
      setAiResponse('');
      setShowHints(false);
    } else {
      setGameCompleted(true);
      onComplete(score + sanity + (streak * 100));
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-950 via-gray-900 to-indigo-950 min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full"
        />
        <p className="text-white text-xl ml-4">Loading Spectral AI Realm...</p>
      </div>
    );
  }

  if (gameCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-purple-950 via-gray-900 to-indigo-950 min-h-screen flex items-center justify-center text-center text-white p-8"
      >
        <div>
          <Sparkles className="w-20 h-20 text-purple-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Prompt Mastery Complete!
          </h2>
          <div className="space-y-2 mb-6">
            <p className="text-2xl">Final Score: {score}</p>
            <p className="text-xl text-purple-300">Spirits Commanded: {currentChallenge + 1}</p>
            <p className="text-xl text-blue-300">Max Prompt Streak: {streak}</p>
          </div>
          <p className="text-gray-300">You have mastered the art of AI communication!</p>
        </div>
      </motion.div>
    );
  }

  if (!challenges[currentChallenge]) return null;

  const currentMission = challenges[currentChallenge];

  return (
    <div className="bg-gradient-to-br from-purple-950 via-gray-900 to-indigo-950 min-h-screen p-6 relative overflow-hidden">
      {/* Floating spirits effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight,
            }}
            animate={{
              y: -100,
              x: Math.random() * window.innerWidth,
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Status HUD */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-black/60 p-4 rounded-lg border border-purple-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-400 font-bold">Sanity</span>
            <span className="text-white">{sanity}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
              animate={{ width: `${sanity}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
        
        <div className="bg-black/60 p-4 rounded-lg border border-blue-500/30">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-400" />
            <span className="text-white font-bold">Score: {score}</span>
          </div>
        </div>

        <div className="bg-black/60 p-4 rounded-lg border border-green-500/30">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-green-400" />
            <span className="text-white font-bold">Streak: {streak}</span>
          </div>
        </div>
        
        <div className="bg-black/60 p-4 rounded-lg border border-gray-500/30">
          <span className="text-gray-300">Challenge {currentChallenge + 1}/{challenges.length}</span>
        </div>
      </div>

      {/* Enemy Status */}
      <motion.div
        className="relative z-10 mb-6 bg-black/60 p-4 rounded-lg border border-red-500/20"
        animate={isProcessing ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 0.5, repeat: isProcessing ? Infinity : 0 }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-red-400 font-bold flex items-center">
            <Ghost className="w-5 h-5 mr-2" />
            {currentMission.aiType}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            currentMission.difficulty === 'hard' ? 'bg-red-900/60 text-red-300' :
            currentMission.difficulty === 'medium' ? 'bg-yellow-900/60 text-yellow-300' :
            'bg-green-900/60 text-green-300'
          }`}>
            {currentMission.difficulty.toUpperCase()}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <motion.div
            className="bg-gradient-to-r from-red-600 to-purple-600 h-3 rounded-full"
            animate={{ width: `${currentMission.ghostPower}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Mission Details */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-black/80 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/20 mb-6"
      >
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <Eye className="w-5 h-5 mr-2 text-indigo-400" />
          Spectral Scenario
        </h3>
        <p className="text-gray-200 mb-4">{currentMission.scenario}</p>
        <div className="bg-indigo-900/40 p-3 rounded-lg border border-indigo-500/30 mb-3">
          <p className="text-indigo-200 font-semibold">Objective: {currentMission.objective}</p>
        </div>
        <div className="bg-gray-900/40 p-3 rounded-lg border border-gray-600/30">
          <p className="text-gray-300 text-sm">Context: {currentMission.context}</p>
        </div>
      </motion.div>

      {/* Prompt Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-green-500/20 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-green-400" />
            Choose Your Prompt
          </h3>
          <button
            onClick={() => setShowHints(!showHints)}
            className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
          >
            {showHints ? 'Hide' : 'Show'} Ancient Wisdom
          </button>
        </div>
        
        <AnimatePresence>
          {showHints && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 p-4 bg-purple-900/40 rounded-lg border border-purple-500/30"
            >
              <h4 className="text-purple-300 font-semibold mb-2">Spectral Guidance:</h4>
              <ul className="space-y-1 text-purple-200 text-sm">
                {currentMission.hints.map((hint, index) => (
                  <li key={index}>• {hint}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="space-y-3">
          {currentMission.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPrompt(option)}
              disabled={isProcessing}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                selectedPrompt === option
                  ? 'bg-green-900/60 border-green-400 text-green-200'
                  : 'bg-gray-800/60 border-gray-600 text-gray-200 hover:border-gray-400 hover:bg-gray-700/60'
              } ${isProcessing ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-green-500/20'}`}
            >
              <span className="font-bold text-sm text-green-400">Option {index + 1}:</span>
              <p className="mt-1 leading-relaxed">{option}</p>
            </motion.button>
          ))}
        </div>
        
        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={evaluatePrompt}
            disabled={isProcessing || !selectedPrompt}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
          >
            {isProcessing ? 'Channeling...' : 'Cast Prompt'}
          </motion.button>
        </div>
      </motion.div>

      {/* AI Response */}
      <AnimatePresence>
        {aiResponse && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 mb-6"
          >
            <h3 className="text-lg font-bold text-purple-300 mb-3">Spectral Response:</h3>
            <div className="bg-gray-900/60 p-4 rounded-lg border border-purple-500/30 mb-4">
              <p className="text-purple-200 italic leading-relaxed">{aiResponse}</p>
            </div>
            
            {!isProcessing && (
              <div className="bg-indigo-900/40 p-4 rounded-lg border border-indigo-500/30">
                <h4 className="text-indigo-300 font-bold mb-2">Prompt Analysis:</h4>
                <p className="text-indigo-200 text-sm leading-relaxed">{currentMission.explanation}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PromptEngineeringGame;