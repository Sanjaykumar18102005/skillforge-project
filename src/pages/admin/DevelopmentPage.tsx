import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Plus, CreditCard as Edit3, Trash2, Eye, X, Lightbulb, Code, FileText } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  type: 'feature' | 'game' | 'improvement' | 'article';
  status: 'planning' | 'development' | 'testing' | 'completed' | 'published';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string;
  createdDate: string;
  dueDate: string;
  progress: number;
  tags: string[];
}

interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  publishDate: string;
  status: 'draft' | 'review' | 'published';
  category: string;
  views: number;
}

const DevelopmentPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'articles' | 'ideas'>('projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [newIdea, setNewIdea] = useState('');
  const [showNewProject, setShowNewProject] = useState(false); // ✅ Restored
  const [showNewArticle, setShowNewArticle] = useState(false); // ✅ Restored
 

  // Mock projects data
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Advanced AI Tutor System',
      description: 'Implement personalized AI tutoring that adapts to user learning patterns',
      type: 'feature',
      status: 'development',
      priority: 'high',
      assignedTo: 'Dev Team Alpha',
      createdDate: '2024-01-15',
      dueDate: '2024-03-01',
      progress: 65,
      tags: ['AI', 'Machine Learning', 'Personalization']
    },
    {
      id: '2',
      title: 'Multiplayer Battle Arena',
      description: 'Create competitive multiplayer modes for skill challenges',
      type: 'game',
      status: 'planning',
      priority: 'medium',
      assignedTo: 'Game Design Team',
      createdDate: '2024-01-20',
      dueDate: '2024-04-15',
      progress: 25,
      tags: ['Multiplayer', 'Competition', 'Real-time']
    },
    {
      id: '3',
      title: 'Mobile App Development',
      description: 'Native mobile applications for iOS and Android platforms',
      type: 'feature',
      status: 'testing',
      priority: 'critical',
      assignedTo: 'Mobile Team',
      createdDate: '2024-02-01',
      dueDate: '2024-05-01',
      progress: 85,
      tags: ['Mobile', 'iOS', 'Android', 'Cross-platform']
    }
  ]);

  // Mock articles data
  const [articles] = useState<Article[]>([
    {
      id: '1',
      title: 'Mastering Critical Thinking in the Digital Age',
      content: 'In today\'s rapidly evolving digital landscape, critical thinking has become more important than ever...',
      author: 'Dr. Sarah Johnson',
      publishDate: '2024-01-25',
      status: 'published',
      category: 'Education',
      views: 1250
    },
    {
      id: '2',
      title: 'The Future of Gamified Learning',
      content: 'Gamification in education is transforming how we approach skill development...',
      author: 'Prof. Michael Chen',
      publishDate: '2024-02-10',
      status: 'review',
      category: 'Technology',
      views: 0
    }
  ]);

  // Mock ideas data
  const [ideas, setIdeas] = useState<string[]>([
    'Virtual Reality skill training environments',
    'Blockchain-based achievement certificates',
    'AI-powered code review challenges',
    'Social learning communities with mentorship',
    'Augmented reality debugging games'
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'published': return 'text-green-400 bg-green-900/40';
      case 'development':
      case 'review': return 'text-blue-400 bg-blue-900/40';
      case 'testing': return 'text-yellow-400 bg-yellow-900/40';
      case 'planning':
      case 'draft': return 'text-purple-400 bg-purple-900/40';
      default: return 'text-gray-400 bg-gray-900/40';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400 bg-red-900/40';
      case 'high': return 'text-orange-400 bg-orange-900/40';
      case 'medium': return 'text-yellow-400 bg-yellow-900/40';
      case 'low': return 'text-green-400 bg-green-900/40';
      default: return 'text-gray-400 bg-gray-900/40';
    }
  };

  const addNewIdea = () => {
    if (newIdea.trim()) {
      setIdeas([...ideas, newIdea.trim()]);
      setNewIdea('');
    }
  };

  const removeIdea = (index: number) => {
    setIdeas(ideas.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center">
            <Wrench className="w-8 h-8 mr-3 text-orange-400" />
            Development Center
          </h1>
          <p className="text-orange-300 text-lg">Create, manage, and publish new features and content</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex space-x-1 bg-black/40 backdrop-blur-md p-1 rounded-lg border border-gray-600/40 shadow-xl shadow-gray-500/10">
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 py-3 px-6 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 ${
                activeTab === 'projects'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <Code className="w-5 h-5" />
              <span>Projects</span>
            </button>
            <button
              onClick={() => setActiveTab('articles')}
              className={`flex-1 py-3 px-6 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 ${
                activeTab === 'articles'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>Articles</span>
            </button>
            <button
              onClick={() => setActiveTab('ideas')}
              className={`flex-1 py-3 px-6 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 ${
                activeTab === 'ideas'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <Lightbulb className="w-5 h-5" />
              <span>Ideas</span>
            </button>
          </div>
        </motion.div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Development Projects</h2>
              <button
                onClick={() => setShowNewProject(true)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-gray-600/40 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-gray-300 text-sm mb-3">{project.description}</p>
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(project.priority)}`}>
                        {project.priority}
                      </span>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Progress</span>
                        <span className="text-white">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-purple-900/40 text-purple-300 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 2 && (
                        <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          +{project.tags.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-gray-400">
                      Due: {new Date(project.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Content Articles</h2>
              <button
                onClick={() => setShowNewArticle(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
            </div>

            <div className="space-y-4">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-gray-600/40 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-white">{article.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(article.status)}`}>
                          {article.status}
                        </span>
                      </div>
                      <p className="text-gray-300 mb-3">{article.content.substring(0, 150)}...</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>By {article.author}</span>
                        <span>{article.category}</span>
                        <span>{article.views} views</span>
                        <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-400 hover:text-blue-300 transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setSelectedArticle(article)}
                        className="text-green-400 hover:text-green-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Ideas Tab */}
        {activeTab === 'ideas' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-white">Innovation Ideas</h2>

            <div className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-gray-600/40 shadow-xl shadow-purple-500/10">
              <h3 className="text-lg font-bold text-white mb-4">Add New Idea</h3>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  placeholder="Enter your innovative idea..."
                  className="flex-1 px-4 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                  onKeyPress={(e) => e.key === 'Enter' && addNewIdea()}
                />
                <button
                  onClick={addNewIdea}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ideas.map((idea, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-gray-600/40 group hover:border-purple-500/60 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                      <p className="text-white">{idea}</p>
                    </div>
                    <button
                      onClick={() => removeIdea(index)}
                      className="text-red-400 hover:text-red-300 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-black/90 rounded-xl p-8 border border-orange-500/20 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-orange-900/40 px-6 py-3 rounded-lg border border-orange-500/30">
                    <span className="text-orange-300 font-bold text-lg">🚧 IN DEVELOPMENT</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Description</h4>
                  <p className="text-gray-300">{selectedProject.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-1">Status</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      selectedProject.status === 'completed' ? 'bg-green-900/60 text-green-300' :
                      selectedProject.status === 'development' ? 'bg-blue-900/60 text-blue-300' :
                      selectedProject.status === 'testing' ? 'bg-yellow-900/60 text-yellow-300' :
                      'bg-purple-900/60 text-purple-300'
                    }`}>
                      {selectedProject.status}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-1">Priority</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      selectedProject.priority === 'critical' ? 'bg-red-900/60 text-red-300' :
                      selectedProject.priority === 'high' ? 'bg-orange-900/60 text-orange-300' :
                      selectedProject.priority === 'medium' ? 'bg-yellow-900/60 text-yellow-300' :
                      'bg-green-900/60 text-green-300'
                    }`}>
                      {selectedProject.priority}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-blue-300 mb-3">Project Files</h4>
                  <div className="space-y-2">
                    <div className="p-3 bg-gray-800/60 rounded-lg border border-gray-600/30 flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-400" />
                      <span className="text-gray-300">project-spec.md</span>
                    </div>
                    <div className="p-3 bg-gray-800/60 rounded-lg border border-gray-600/30 flex items-center space-x-3">
                      <Code className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">main-component.tsx</span>
                    </div>
                    <div className="p-3 bg-gray-800/60 rounded-lg border border-gray-600/30 flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-purple-400" />
                      <span className="text-gray-300">design-mockups.figma</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Article Detail Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-black/90 rounded-xl p-8 border border-blue-500/20 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">{selectedArticle.title}</h3>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>By {selectedArticle.author}</span>
                  <span>•</span>
                  <span>{selectedArticle.category}</span>
                  <span>•</span>
                  <span>{new Date(selectedArticle.publishDate).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{selectedArticle.views} views</span>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {selectedArticle.content}
                  </p>
                  <p className="text-gray-300 leading-relaxed mt-4">
                    This comprehensive guide explores the latest trends and methodologies in modern education technology. 
                    From gamification strategies to AI-powered learning systems, we dive deep into what makes learning 
                    engaging and effective in today's digital landscape.
                  </p>
                  <p className="text-gray-300 leading-relaxed mt-4">
                    Key topics covered include interactive learning environments, progress tracking systems, 
                    and the psychology behind effective skill acquisition through gaming mechanics.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
{/* Placeholder for New Project Modal */}
{showNewProject && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">
    <div className="bg-gray-900/80 p-6 rounded-xl border border-orange-500 text-white shadow-xl max-w-md w-full">
      <h2 className="text-xl font-bold mb-4">New Project Modal</h2>
      <p>This is a placeholder modal. You can build the form here later.</p>
      <button
        onClick={() => setShowNewProject(false)}
        className="mt-4 px-4 py-2 bg-orange-600 rounded hover:bg-orange-700 transition"
      >
        Close
      </button>
    </div>
  </div>
)}

{/* Placeholder for New Article Modal */}
{showNewArticle && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">
    <div className="bg-gray-900/80 p-6 rounded-xl border border-blue-500 text-white shadow-xl max-w-md w-full">
      <h2 className="text-xl font-bold mb-4">New Article Modal</h2>
      <p>This is a placeholder modal. You can build the form here later.</p>
      <button
        onClick={() => setShowNewArticle(false)}
        className="mt-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
      >
        Close
      </button>
    </div>
  </div>
)}
    </div>
  );
};

export default DevelopmentPage;