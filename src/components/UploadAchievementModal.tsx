import React, { useState, FormEvent } from 'react';
import { X, Upload, Trophy, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadAchievementModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsUploading(true);
    
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setSuccess('Achievement uploaded successfully! It will be visible after review.');
      setTimeout(() => {
        onClose();
        setSuccess('');
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-base-card border border-base-border w-full max-w-md p-6 rounded-sm shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-vidyut-pink/10 mb-4">
                <Trophy className="text-vidyut-pink" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white font-display">Upload Achievement</h2>
              <p className="text-gray-400 text-sm mt-2">Share your hackathon wins and innovations.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/50 text-red-500 text-sm rounded-sm">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-3 bg-green-500/10 border border-green-500/50 text-green-500 text-sm rounded-sm">
                  {success}
                </div>
              )}

              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Trophy className="text-gray-500" size={18} />
                  </div>
                  <input
                    type="text"
                    name="title"
                    required
                    placeholder="Achievement Title (e.g., SIH Winner)"
                    className="w-full pl-10 pr-4 py-3 bg-[#0a0a0a] border border-base-border text-white placeholder-gray-500 focus:outline-none focus:border-vidyut-pink rounded-sm transition-colors"
                  />
                </div>
                
                <div className="relative">
                  <textarea
                    name="description"
                    required
                    placeholder="Describe the achievement..."
                    rows={3}
                    className="w-full p-3 bg-[#0a0a0a] border border-base-border text-white placeholder-gray-500 focus:outline-none focus:border-vidyut-pink rounded-sm transition-colors resize-none"
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <ImageIcon className="text-gray-500" size={18} />
                  </div>
                  <input
                    type="url"
                    name="imageUrl"
                    required={!imagePreview}
                    placeholder="Image URL (or upload below)"
                    className="w-full pl-10 pr-4 py-3 bg-[#0a0a0a] border border-base-border text-white placeholder-gray-500 focus:outline-none focus:border-vidyut-pink rounded-sm transition-colors"
                  />
                </div>
                
                {/* File upload visual */}
                <label className="border-2 border-dashed border-base-border p-4 text-center rounded-sm hover:border-gray-500 transition-colors cursor-pointer bg-[#0a0a0a] block relative overflow-hidden">
                    <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
                    {imagePreview ? (
                      <div className="h-32 w-full relative">
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <p className="text-white text-sm font-semibold">Change Photo</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto text-gray-500 mb-2" size={24} />
                        <p className="text-sm text-gray-400">Click to upload photo or drag & drop</p>
                        <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                      </>
                    )}
                </label>

              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-vidyut-pink text-white py-3 rounded-sm font-semibold hover:bg-vidyut-pink/90 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-6"
              >
                {isUploading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Submit Achievement</span>
                    <Upload size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
