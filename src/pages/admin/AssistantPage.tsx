import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  MessageSquare, 
  Send, 
  BarChart3,
  Users,
  TrendingUp,
  Activity
} from 'lucide-react';

const AssistantPage: React.FC = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'assistant',
      message: 'Welcome to the Admin AI Assistant! I can help you analyze user data, track engagement metrics, and provide insights about your platform. What would you like to know?',
      timestamp: new Date().toISOString()
    }
  ]);

  const insights = [
    {
      title: 'User Engagement',
      value: '78%',
      trend: '+12%',
      description: 'Weekly active users completing challenges',
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      title: 'Skill Completion Rate',
      value: '65%',
      trend: '+8%',
      description: 'Users finishing started skill paths',
      icon: Activity,
      color: 'text-blue-400'
    },
    {
      title: 'New Registrations',
      value: '234',
      trend: '+23%',
      description: 'Warriors joined this week',
      icon: Users,
      color: 'text-purple-400'
    }
  ];

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newUserMessage = {
      type: 'user',
      message,
      timestamp: new Date().toISOString()
    };

    setChatHistory(prev => [...prev, newUserMessage]);
    setMessage('');

    try {
      const modelName = "gemini-2.5-flash";  // or another supported model
const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`;

const res = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [
      {
        role: 'user',
        parts: [{ text: message }]
      }
    ]
  })
});

      const data = await res.json();
      console.log("Gemini raw response:", data);  // debug log

      // ✅ Safe response handling
      let reply = "⚠️ Gemini returned no usable text.";
      if (data?.candidates?.length > 0) {
        const parts = data.candidates[0].content?.parts;
        if (parts?.length > 0) {
          reply = parts[0].text || JSON.stringify(parts[0]);
        }
      } else if (data?.promptFeedback) {
        reply = "⚠️ Gemini blocked the response due to safety filters.";
      } else if (data?.error) {
        reply = `⚠️ API Error: ${data.error.message}`;
      }

      const aiMessage = {
        type: 'assistant',
        message: reply,
        timestamp: new Date().toISOString()
      };

      setChatHistory(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error('Gemini fetch error:', err);
      setChatHistory(prev => [...prev, {
        type: 'assistant',
        message: 'Error fetching response from Gemini API.',
        timestamp: new Date().toISOString()
      }]);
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
            <Bot className="w-8 h-8 mr-3 text-cyan-400" />
            AI Command Assistant
          </h1>
          <p className="text-cyan-300 text-lg">Your intelligent analytics and management companion</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-black/60 backdrop-blur-sm rounded-xl border border-cyan-500/20 h-[600px] flex flex-col"
            >
              {/* Chat Header */}
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-cyan-400" />
                  Strategic Analysis Chat
                </h2>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {chatHistory.map((chat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] p-4 rounded-lg ${
                      chat.type === 'user' 
                        ? 'bg-purple-600/60 text-white border border-purple-500/30' 
                        : 'bg-cyan-900/40 text-cyan-100 border border-cyan-500/20'
                    }`}>
                      <p className="leading-relaxed">{chat.message}</p>
                      <p className="text-xs opacity-60 mt-2">
                        {new Date(chat.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-6 border-t border-gray-700">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask about analytics, user behavior, or platform insights..."
                    className="flex-1 px-4 py-3 bg-gray-800/60 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={sendMessage}
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white p-3 rounded-lg transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Insights Panel */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-purple-400" />
                Live Insights
              </h3>
              
              <div className="space-y-4">
                {insights.map((insight, index) => (
                  <div key={index} className="p-4 bg-gray-800/40 rounded-lg border border-gray-600/30">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <insight.icon className={`w-5 h-5 ${insight.color}`} />
                        <h4 className="font-semibold text-white">{insight.title}</h4>
                      </div>
                      <span className={`text-sm font-bold ${insight.color}`}>{insight.trend}</span>
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">{insight.value}</p>
                    <p className="text-gray-400 text-sm">{insight.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20"
            >
              <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
              
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-orange-900/40 hover:bg-orange-900/60 rounded-lg border border-orange-500/30 transition-all">
                  <span className="text-orange-300 font-semibold">Generate Weekly Report</span>
                </button>
                <button className="w-full text-left p-3 bg-blue-900/40 hover:bg-blue-900/60 rounded-lg border border-blue-500/30 transition-all">
                  <span className="text-blue-300 font-semibold">Export User Data</span>
                </button>
                <button className="w-full text-left p-3 bg-green-900/40 hover:bg-green-900/60 rounded-lg border border-green-500/30 transition-all">
                  <span className="text-green-300 font-semibold">Analyze Engagement</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssistantPage;
