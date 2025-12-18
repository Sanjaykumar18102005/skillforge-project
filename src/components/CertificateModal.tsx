import React from 'react';
import { motion } from 'framer-motion';
import { X, Download, Share2, Award, Calendar, User } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  skillName: string;
  userName: string;
  completionDate: string;
  skillType: string;
}

const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  skillName,
  userName,
  completionDate,
  skillType
}) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Create a canvas to generate the certificate image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 600;

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // Border
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 760, 560);

    // Title
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE OF MASTERY', 400, 120);

    // Subtitle
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px Arial';
    ctx.fillText('SkillForge Gaming Academy', 400, 160);

    // Main text
    ctx.font = '20px Arial';
    ctx.fillText('This certifies that', 400, 220);

    // User name
    ctx.fillStyle = '#00ff88';
    ctx.font = 'bold 36px Arial';
    ctx.fillText(userName, 400, 280);

    // Achievement text
    ctx.fillStyle = '#ffffff';
    ctx.font = '20px Arial';
    ctx.fillText('has successfully mastered', 400, 320);

    // Skill name
    ctx.fillStyle = '#ff6b6b';
    ctx.font = 'bold 32px Arial';
    ctx.fillText(skillName, 400, 380);

    // Completion date
    ctx.fillStyle = '#ffffff';
    ctx.font = '18px Arial';
    ctx.fillText(`Completed on: ${completionDate}`, 400, 450);

    // Skill type
    ctx.fillStyle = '#a855f7';
    ctx.font = 'italic 16px Arial';
    ctx.fillText(`Category: ${skillType}`, 400, 480);

    // Download the image
    const link = document.createElement('a');
    link.download = `${skillName}_Certificate_${userName}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${skillName} Certificate`,
          text: `I've mastered ${skillName} on SkillForge! 🎮🏆`,
          url: window.location.origin
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      const text = `I've mastered ${skillName} on SkillForge! 🎮🏆 ${window.location.origin}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        alert('Certificate details copied to clipboard!');
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Certificate details copied to clipboard!');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 rounded-xl p-8 max-w-2xl w-full border-4 border-yellow-400 relative"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Certificate Content */}
        <div className="text-center space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <Award className="w-16 h-16 text-yellow-400 mx-auto" />
            <h1 className="text-4xl font-bold text-yellow-400">CERTIFICATE OF MASTERY</h1>
            <p className="text-purple-300 text-lg">SkillForge Gaming Academy</p>
          </div>

          {/* Decorative line */}
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto"></div>

          {/* Main content */}
          <div className="space-y-4">
            <p className="text-white text-xl">This certifies that</p>
            
            <div className="flex items-center justify-center space-x-2 bg-black/40 p-4 rounded-lg border border-green-500/30">
              <User className="w-6 h-6 text-green-400" />
              <h2 className="text-3xl font-bold text-green-400">{userName}</h2>
            </div>

            <p className="text-white text-xl">has successfully mastered</p>

            <div className="bg-black/40 p-4 rounded-lg border border-red-500/30">
              <h3 className="text-2xl font-bold text-red-400">{skillName}</h3>
              <p className="text-purple-300 mt-2">Category: {skillType}</p>
            </div>

            <div className="flex items-center justify-center space-x-2 text-gray-300">
              <Calendar className="w-5 h-5" />
              <p>Completed on: {completionDate}</p>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="flex justify-center space-x-8 text-4xl">
            <span>🎮</span>
            <span>🏆</span>
            <span>⚔️</span>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-4 pt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CertificateModal;