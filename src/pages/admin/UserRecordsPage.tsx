import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Database, Search, Filter, CreditCard as Edit3, Eye, Save, X, User, Trophy, Shield, Crown, Star } from 'lucide-react';

interface UserRecord {
  id: string;
  username: string;
  email: string;
  level: number;
  xp: number;
  completedSkills: string[];
  currentPath: string[];
  lastActive: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive' | 'banned';
  joinedDate: string;
  totalPlayTime: string;
  achievements: string[];
  preferences: {
    theme: string;
    notifications: boolean;
    difficulty: string;
  };
}

const UserRecordsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editedUser, setEditedUser] = useState<UserRecord | null>(null);
  const { getAllUsers, updateUser } = useAuth();

  // Get real user data from context
  const allUsers = getAllUsers();
  const mockUserRecords: UserRecord[] = allUsers.map(user => ({
    ...user,
    lastActive: Math.random() > 0.5 ? '2 hours ago' : '1 day ago',
    status: 'active' as const,
    totalPlayTime: `${Math.floor(Math.random() * 100) + 10} hours`,
    achievements: user.completedSkills.length > 0 ? ['First Blood', 'Skill Master'] : ['First Blood'],
    preferences: {
      theme: 'dark',
      notifications: true,
      difficulty: 'intermediate'
    }
  }));

  const filteredUsers = mockUserRecords.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleEditUser = (user: UserRecord) => {
    setSelectedUser(user);
    setEditedUser({ ...user });
    setEditMode(true);
  };

  const handleSaveUser = () => {
    if (editedUser) {
      // Update user in the context
      updateUser(editedUser.id, {
        username: editedUser.username,
        email: editedUser.email,
        level: editedUser.level,
        xp: editedUser.xp
      });
      setEditMode(false);
      setSelectedUser(editedUser);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditedUser(null);
  };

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
            <Database className="w-8 h-8 mr-3 text-blue-400" />
            User Records Management
          </h1>
          <p className="text-blue-300 text-lg">Complete 360° user profile management and analytics</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-gray-600/40 shadow-xl shadow-gray-500/10 mb-8"
        >
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search user records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-10 pr-8 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="banned">Banned</option>
              </select>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Users List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-gray-600/40 shadow-xl shadow-gray-500/10"
          >
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6">User Records</h2>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredUsers.map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                      selectedUser?.id === user.id
                        ? 'bg-blue-900/30 backdrop-blur-sm border-blue-500/60 shadow-lg shadow-blue-500/20'
                        : 'bg-gray-800/30 backdrop-blur-sm border-gray-600/40 hover:border-gray-500/60 hover:shadow-lg hover:shadow-gray-500/10'
                    }`}
                    onClick={() => setSelectedUser(user)}
                  >
                    <div className="flex items-center justify-between mb-2">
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
                          <p className="text-gray-400 text-sm">Level {user.level}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditUser(user);
                          }}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* User Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-gray-600/40 shadow-xl shadow-gray-500/10"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">User Details</h2>
                {selectedUser && !editMode && (
                  <button
                    onClick={() => handleEditUser(selectedUser)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              {selectedUser ? (
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="bg-gray-800/30 backdrop-blur-sm p-4 rounded-lg border border-gray-600/30 shadow-lg shadow-gray-500/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <User className="w-5 h-5 mr-2 text-blue-400" />
                      Basic Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 text-sm">Username</label>
                        {editMode ? (
                          <input
                            type="text"
                            value={editedUser?.username || ''}
                            onChange={(e) => setEditedUser(prev => prev ? {...prev, username: e.target.value} : null)}
                            className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                          />
                        ) : (
                          <p className="text-white font-semibold">{selectedUser.username}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Email</label>
                        {editMode ? (
                          <input
                            type="email"
                            value={editedUser?.email || ''}
                            onChange={(e) => setEditedUser(prev => prev ? {...prev, email: e.target.value} : null)}
                            className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                          />
                        ) : (
                          <p className="text-white">{selectedUser.email}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Status</label>
                        {editMode ? (
                          <select
                            value={editedUser?.status || ''}
                            onChange={(e) => setEditedUser(prev => prev ? {...prev, status: e.target.value as 'active' | 'inactive' | 'banned'} : null)}
                            className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="banned">Banned</option>
                          </select>
                        ) : (
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(selectedUser.status)}`}>
                            {selectedUser.status}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Role</label>
                        <p className="text-white capitalize">{selectedUser.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress Stats */}
                  <div className="bg-gray-800/30 backdrop-blur-sm p-4 rounded-lg border border-gray-600/30 shadow-lg shadow-gray-500/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
                      Progress & Stats
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 text-sm">Level</label>
                        <p className="text-yellow-400 font-bold text-xl">{selectedUser.level}</p>
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Total XP</label>
                        <p className="text-blue-400 font-bold text-xl">{selectedUser.xp.toLocaleString()}</p>
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Completed Skills</label>
                        <p className="text-green-400 font-bold">{selectedUser.completedSkills.length}</p>
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Total Play Time</label>
                        <p className="text-purple-400 font-bold">{selectedUser.totalPlayTime}</p>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="bg-gray-800/30 backdrop-blur-sm p-4 rounded-lg border border-gray-600/30 shadow-lg shadow-gray-500/10">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-orange-400" />
                      Achievements
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.achievements.map((achievement, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-orange-900/40 text-orange-300 rounded-full text-sm border border-orange-500/30"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Edit Actions */}
                  {editMode && (
                    <div className="flex space-x-3">
                      <button
                        onClick={handleSaveUser}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Eye className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">Select a user to view detailed records</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UserRecordsPage;