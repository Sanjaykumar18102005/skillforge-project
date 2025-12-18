import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  Trophy, 
  Bot,
  Users,
  BarChart3,
  FileText,
  Rocket
} from 'lucide-react';

const HomePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const recentArticles = [
    {
      id: '1',
      title: 'Mastering Critical Thinking in the Digital Age',
      excerpt: 'Learn how to develop logical reasoning skills through immersive gaming experiences...',
      author: 'Dr. Sarah Johnson',
      publishDate: '2024-01-25',
      category: 'Education'
    },
    {
      id: '2',
      title: 'The Future of Gamified Learning',
      excerpt: 'Discover how gaming mechanics are revolutionizing skill development and education...',
      author: 'Prof. Michael Chen',
      publishDate: '2024-02-10',
      category: 'Technology'
    }
  ];

  const upcomingProjects = [
    {
      id: '1',
      title: 'Advanced AI Tutor System',
      description: 'Personalized AI tutoring that adapts to your learning style',
      expectedRelease: 'March 2024',
      progress: 65
    },
    {
      id: '2',
      title: 'Multiplayer Battle Arena',
      description: 'Compete with other players in real-time skill challenges',
      expectedRelease: 'April 2024',
      progress: 25
    }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-purple-300 text-lg">
            {user?.role === 'admin' ? 'Command Center Active' : 'Ready for your next challenge?'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="floating-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-400 neon-glow" />
                <h3 className="text-white font-bold">Your Progress</h3>
              </div>
              <span className="text-2xl font-bold text-yellow-400">Lv.{user?.level}</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Total XP</span>
                <span className="text-white font-semibold">{user?.xp}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Completed Skills</span>
                <span className="text-white font-semibold">{user?.completedSkills.length}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="floating-card p-6"
          >
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-400 neon-glow" />
              <h3 className="text-white font-bold">Weekly Stats</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Games Played</span>
                <span className="text-white font-semibold">12</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Win Rate</span>
                <span className="text-white font-semibold">78%</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="floating-card p-6 holographic"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Clock className="w-6 h-6 text-white neon-glow" />
              <h3 className="text-white font-bold">Active Time</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Today</span>
                <span className="text-white font-semibold">2.5h</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">This Week</span>
                <span className="text-white font-semibold">18h</span>
              </div>
            </div>
          </motion.div>

          {/* Add more cards or sections here as needed */}
        </div>

        {/* Admin Quick Actions - Only for Admin Users */}
        {user?.role === 'admin' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Admin Command Center</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/admin/assistant')}
                className="floating-card p-6 text-left hover:border-cyan-400/40 transition-all duration-300"
              >
                <Bot className="w-8 h-8 text-cyan-400 mb-4 neon-glow" />
                <h3 className="text-xl font-bold text-white mb-2">AI Assistant</h3>
                <p className="text-gray-300 text-sm">Analytics and insights dashboard</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/admin/records')}
                className="floating-card p-6 text-left hover:border-green-400/40 transition-all duration-300"
              >
                <Users className="w-8 h-8 text-green-400 mb-4 neon-glow" />
                <h3 className="text-xl font-bold text-white mb-2">User Management</h3>
                <p className="text-gray-300 text-sm">Manage user records and profiles</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/admin/development')}
                className="floating-card p-6 text-left hover:border-orange-400/40 transition-all duration-300"
              >
                <BarChart3 className="w-8 h-8 text-orange-400 mb-4 neon-glow" />
                <h3 className="text-xl font-bold text-white mb-2">Development Center</h3>
                <p className="text-gray-300 text-sm">Projects and content management</p>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Recent Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-blue-500/20 shadow-xl shadow-blue-500/10 hover:border-blue-400/40 transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-300 text-sm font-semibold">{article.category}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{article.title}</h3>
                <p className="text-gray-300 mb-4">{article.excerpt}</p>
                <div className="flex justify-between items-center text-sm text-gray-400">
                  <span>By {article.author}</span>
                  <span>{article.publishDate}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Upcoming Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 shadow-xl shadow-purple-500/10"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <Rocket className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 text-sm font-semibold">Coming Soon</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-white">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <p className="text-gray-400 text-sm">Expected: {project.expectedRelease}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;