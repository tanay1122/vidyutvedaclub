import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { mockAchievements } from '../data';
import UploadAchievementModal from './UploadAchievementModal';

export default function AchievementsGallery() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <>
      <section id="achievements" className="py-24 bg-base-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Trophy className="text-vidyut-pink" size={24} />
                <h2 className="text-vidyut-pink font-semibold uppercase tracking-wider text-sm">Hall of Fame</h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">Our Achievements</h3>
              <p className="text-gray-400 max-w-2xl text-lg">
                Celebrating our milestones, hackathon victories, and innovation awards.
              </p>
            </div>
            <button 
              onClick={() => setIsUploadOpen(true)}
              className="mt-6 md:mt-0 bg-transparent border border-base-border text-white px-6 py-3 rounded-sm font-semibold hover:bg-base-card transition-colors flex items-center justify-center space-x-2"
            >
              <span>Upload Achievement</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#0a0a0a] border border-base-border rounded-sm overflow-hidden group hover:border-gray-700 transition-colors"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={achievement.imageUrl} 
                    alt={achievement.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-vidyut-pink text-white text-xs font-bold px-3 py-1 rounded-sm flex items-center space-x-1">
                    <Trophy size={12} />
                    <span>Winner</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{achievement.title}</h4>
                  <p className="text-gray-400 text-sm">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <UploadAchievementModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </>
  );
}
