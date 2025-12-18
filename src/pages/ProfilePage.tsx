import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Trophy, 
  Star, 
  Calendar,
  Target,
  Zap,
  Award,
  CheckCircle,
  Gamepad2
} from 'lucide-react';
import { skills } from '../data/skills';
import CertificateModal from '../components/CertificateModal';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCertificate, setSelectedCertificate] = React.useState<{
    skillName: string;
    skillType: string;
    completionDate: string;
  } | null>(null);

  if (!user) return null;

  const achievements = [
    { id: 1, name: 'First Blood', description: 'Complete your first challenge', icon: '🩸' },
    { id: 2, name: 'SQL Slayer', description: 'Master 10 SQL queries', icon: '⚔️' },
    { id: 3, name: 'Critical Mind', description: 'Solve 5 logic puzzles', icon: '🧠' },
    { id: 4, name: 'Prompt Wizard', description: 'Create 15 effective prompts', icon: '🔮' },
    { id: 5, name: 'Survivor', description: 'Maintain 80% win rate', icon: '🛡️' },
    { id: 6, name: 'Legend', description: 'Reach level 20', icon: '👑' },
  ];

  const completedSkillsData = skills.filter(skill => 
    user.completedSkills.includes(skill.id)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="floating-card p-8 mb-8 holographic"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center neon-glow">
                <User className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-500 rounded-full p-1">
                <Trophy className="w-6 h-6 text-yellow-900" />
              </div>
            </div>
            
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold text-white mb-2 glitch-text" data-text={user.username}>{user.username}</h1>
              <p className="text-purple-300 text-lg mb-3">{user.email}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="flex items-center space-x-2 glass-button px-4 py-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-bold">Level {user.level}</span>
                </div>
                <div className="flex items-center space-x-2 glass-button px-4 py-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-bold">{user.xp} XP</span>
                </div>
                <div className="flex items-center space-x-2 glass-button px-4 py-2">
                  <Calendar className="w-5 h-5 text-green-400" />
                  <span className="text-white font-bold">Joined {user.joinedDate}</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">
                {user.role === 'admin' ? '👑' : '⚔️'}
              </div>
              <p className="text-gray-300 text-sm capitalize">{user.role}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Completed Skills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="floating-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-2 text-green-400 neon-glow" />
              Conquered Realms
            </h2>
            
            <>
            {completedSkillsData.length > 0 ? (
              <div className="space-y-4">
                {completedSkillsData.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 glass-button cursor-pointer hover:bg-green-900/50 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
                    onClick={() => setSelectedCertificate({
                      skillName: skill.name,
                      skillType: skill.gameType,
                      completionDate: new Date().toLocaleDateString()
                    })}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-green-300">{skill.name}</h3>
                      <span className="text-yellow-400 font-semibold">+{skill.xpReward} XP</span>
                    </div>
                    <p className="text-green-200 text-sm mb-2">{skill.gameType}</p>
                    <div className="flex justify-between items-center text-xs text-green-400">
                      <span>{skill.difficulty} difficulty</span>
                      <span className="flex items-center space-x-1">
                        <span>✓ Mastered</span>
                        <span className="text-yellow-400">🏆 Click for Certificate</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Target className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No skills conquered yet. Start your journey!</p>
              </div>
            )}
            </>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-yellow-500/30 shadow-xl shadow-yellow-500/10"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Award className="w-6 h-6 mr-2 text-yellow-400" />
              Battle Honors
            </h2>
            
            <div className="grid grid-cols-1 gap-3">
              {achievements.map((achievement, index) => {
                const isUnlocked = index < user.level / 3; // Simple unlock logic
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      isUnlocked 
                        ? 'bg-yellow-900/30 backdrop-blur-sm border-yellow-500/40 hover:border-yellow-400/60 hover:shadow-lg hover:shadow-yellow-500/20' 
                        : 'bg-gray-800/30 backdrop-blur-sm border-gray-600/40'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h3 className={`font-bold ${isUnlocked ? 'text-yellow-300' : 'text-gray-500'}`}>
                          {achievement.name}
                        </h3>
                        <p className={`text-sm ${isUnlocked ? 'text-yellow-200' : 'text-gray-400'}`}>
                          {achievement.description}
                        </p>
                      </div>
                      {isUnlocked && (
                        <CheckCircle className="w-5 h-5 text-yellow-400" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Certificate Modal */}
        <CertificateModal
          isOpen={selectedCertificate !== null}
          onClose={() => setSelectedCertificate(null)}
          skillName={selectedCertificate?.skillName || ''}
          userName={user.username}
          completionDate={selectedCertificate?.completionDate || ''}
          skillType={selectedCertificate?.skillType || ''}
        />

        {/* Current Path Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-black/40 backdrop-blur-md rounded-xl p-6 border border-purple-500/30 shadow-xl shadow-purple-500/10"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Target className="w-6 h-6 mr-2 text-purple-400" />
            Active Quests
          </h2>
          
          {user.currentPath.length > 0 ? (
            <div className="space-y-4">
              {user.currentPath.map((skillId) => {
                const skill = skills.find(s => s.id === skillId);
                if (!skill) return null;
                
                const progress = Math.random() * 100; // Mock progress
                
                return (
                  <div key={skillId} className="p-4 bg-purple-900/30 backdrop-blur-sm rounded-lg border border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-bold text-purple-300">{skill.name}</h3>
                      <span className="text-purple-300 text-sm">{Math.round(progress)}% Complete</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-gray-400 text-sm">{skill.gameType}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Gamepad2 className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">No active quests. Visit the Games page to start your adventure!</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;