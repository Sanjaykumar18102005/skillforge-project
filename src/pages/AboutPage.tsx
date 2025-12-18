import React from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Target, 
  Users, 
  Award, 
  Zap, 
  Brain,
  Code,
  MessageSquare,
  Shield,
  Rocket
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Critical Thinking Mastery',
      description: 'Survive zombie apocalypse scenarios while developing logical reasoning and problem-solving skills.',
      color: 'text-green-400'
    },
    {
      icon: Code,
      title: 'SQL Combat Arena',
      description: 'Battle data corruption demons in epic database warfare while mastering query optimization.',
      color: 'text-red-400'
    },
    {
      icon: MessageSquare,
      title: 'Prompt Engineering Horror',
      description: 'Navigate haunted AI realms and command spectral intelligences through masterful prompt crafting.',
      color: 'text-purple-400'
    }
  ];

  const stats = [
    { label: 'Active Warriors', value: '10,000+', icon: Users },
    { label: 'Skills Mastered', value: '50,000+', icon: Award },
    { label: 'XP Earned', value: '2.5M+', icon: Zap },
    { label: 'Completion Rate', value: '94%', icon: Target }
  ];

  const team = [
    {
      name: 'Alex Shadow',
      role: 'Lead Game Designer',
      description: 'Former AAA game developer with 10+ years creating immersive learning experiences.',
      avatar: '🎮'
    },
    {
      name: 'Maya Code',
      role: 'AI Learning Specialist',
      description: 'PhD in Educational Psychology, specializing in gamified skill acquisition.',
      avatar: '🧠'
    },
    {
      name: 'Zara Tech',
      role: 'Platform Architect',
      description: 'Full-stack wizard crafting scalable learning platforms for the next generation.',
      avatar: '⚡'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0.2,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-8">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="relative neon-glow"
              >
                <Gamepad2 className="w-20 h-20 text-purple-400" />
              </motion.div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 glitch-text" data-text="SkillForge">
              <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                SkillForge
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 leading-relaxed">
              Where Learning Becomes an <span className="text-orange-400 font-bold">Epic Adventure</span>
            </p>
            
            <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Transform your professional skills through immersive gaming experiences. 
              Battle through zombie apocalypses, combat data corruption, and navigate haunted AI realms 
              while mastering critical thinking, SQL, and prompt engineering.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="text-cyan-400">Mission</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We believe learning should be thrilling, not tedious. By combining cutting-edge game design 
              with proven educational methodologies, we create experiences that make skill development 
              addictive and achievement inevitable.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="floating-card p-8 holographic"
          >
            <div className="flex items-center justify-center mb-6">
              <Rocket className="w-12 h-12 text-cyan-400 neon-glow" />
            </div>
            <h3 className="text-2xl font-bold text-white text-center mb-4">
              Revolutionizing Professional Development
            </h3>
            <p className="text-gray-300 text-center leading-relaxed">
              Traditional learning is broken. Boring courses, forgotten knowledge, and zero engagement. 
              SkillForge fixes this by turning every lesson into a quest, every challenge into a boss battle, 
              and every achievement into a victory worth celebrating.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Epic <span className="text-orange-400">Skill Realms</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Each skill is transformed into an immersive world with unique themes, challenges, and rewards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-8 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <feature.icon className={`w-16 h-16 ${feature.color} neon-glow`} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white text-center mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 text-center leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Battle-Tested <span className="text-green-400">Results</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-gray-600/30 hover:border-cyan-500/50 transition-all duration-300">
                  <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Meet the <span className="text-purple-400">Guild Masters</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our team of gaming veterans, learning experts, and technology wizards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-black/60 backdrop-blur-sm rounded-xl p-8 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300 text-center"
              >
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-purple-400 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-300 leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-purple-900/60 to-blue-900/60 backdrop-blur-sm rounded-2xl p-12 border border-purple-500/20"
          >
            <Shield className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Begin Your <span className="text-cyan-400">Quest</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join thousands of warriors who have transformed their careers through epic skill adventures. 
              Your journey to mastery starts with a single battle.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all duration-300 shadow-lg shadow-cyan-500/20"
            >
              Enter the Arena
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;