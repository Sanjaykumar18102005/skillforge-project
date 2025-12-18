import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  Filter, 
  Eye, 
  TrendingUp,
  Calendar,
  Crown,
  Shield
} from 'lucide-react';

interface UserData {
  id: string;
  username: string;
  email: string;
  level: number;
  xp: number;
  completedSkills: number;
  lastActive: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive' | 'banned';
}

const UserManagementPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);

  // Mock user data
  const mockUsers: UserData[] = [
    {
      id: '1',
      username: 'SkillHunter',
      email: 'player@gaming.com',
      level: 15,
      xp: 3200,
      completedSkills: 1,
      lastActive: '2 hours ago',
      role: 'user',
      status: 'active'
    },
    {
      id: '2',
      username: 'DataWarrior',
      email: 'warrior@gaming.com',
      level: 22,
      xp: 5500,
      completedSkills: 2,
      lastActive: '1 day ago',
      role: 'user',
      status: 'active'
    },
    {
      id: '3',
      username: 'CodeMaster',
      email: 'master@gaming.com',
      level: 8,
      xp: 1200,
      completedSkills: 0,
      lastActive: '5 days ago',
      role: 'user',
      status: 'inactive'
    }
  ];

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-900/40';
      case 'inactive': return 'text-yellow-400 bg-yellow-900/40';
      case 'banned': return 'text-red-400 bg-red-900/40';
      default: return 'text-gray-400 bg-gray-900/40';
    }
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
            <Users className="w-8 h-8 mr-3 text-purple-400" />
            User Command Center
          </h1>
          <p className="text-purple-300 text-lg">Monitor and manage your warrior academy</p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-green-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-semibold">Total Users</p>
                <p className="text-3xl font-bold text-white">1,247</p>
              </div>
              <Users className="w-8 h-8 text-green-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-400 text-sm font-semibold">Active Today</p>
                <p className="text-3xl font-bold text-white">892</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-400 text-sm font-semibold">New This Week</p>
                <p className="text-3xl font-bold text-white">156</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 text-sm font-semibold">Avg Level</p>
                <p className="text-3xl font-bold text-white">12.5</p>
              </div>
              <Crown className="w-8 h-8 text-yellow-400" />
            </div>
          </motion.div>
        </div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-gray-600/30 mb-8"
        >
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search warriors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="pl-10 pr-8 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 appearance-none cursor-pointer"
              >
                <option value="all">All Roles</option>
                <option value="user">Users</option>
                <option value="admin">Admins</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-black/60 backdrop-blur-sm rounded-xl border border-gray-600/30 overflow-hidden"
        >
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Registered Warriors</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Warrior</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Level</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">XP</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Skills</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Status</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Last Active</th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                            {user.role === 'admin' ? (
                              <Crown className="w-5 h-5 text-white" />
                            ) : (
                              <Shield className="w-5 h-5 text-white" />
                            )}
                          </div>
                          <div>
                            <p className="text-white font-semibold">{user.username}</p>
                            <p className="text-gray-400 text-sm">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-yellow-400 font-bold">{user.level}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-blue-400 font-semibold">{user.xp.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-green-400 font-semibold">{user.completedSkills}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-300 text-sm">{user.lastActive}</span>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="text-purple-400 hover:text-purple-300 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* User Detail Modal */}
        {selectedUser && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-black/90 rounded-xl p-8 border border-purple-500/20 max-w-md w-full"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Warrior Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-purple-300 text-sm">Username</label>
                  <p className="text-white font-semibold">{selectedUser.username}</p>
                </div>
                <div>
                  <label className="text-purple-300 text-sm">Email</label>
                  <p className="text-white">{selectedUser.email}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-purple-300 text-sm">Level</label>
                    <p className="text-white font-semibold">{selectedUser.level}</p>
                  </div>
                  <div>
                    <label className="text-purple-300 text-sm">XP</label>
                    <p className="text-white font-semibold">{selectedUser.xp}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-8">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors">
                  Edit User
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagementPage;