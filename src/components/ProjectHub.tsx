import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Users, TrendingUp } from 'lucide-react';
import { ProjectStatus, Project } from '../types';

export default function ProjectHub() {
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All');
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  const filteredProjects = projects.filter(p => filter === 'All' || p.status === filter);

  return (
    <section id="projects" className="py-24 bg-base-card/30 border-y border-base-border">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Project Hub</h2>
            <p className="text-gray-400 max-w-2xl">
              Explore our portfolio of active R&D and funded ventures. Filter by status to see what's brewing in the club versus what's ready for market.
            </p>
          </div>
          
          <div className="flex space-x-2 mt-6 md:mt-0 bg-base-dark p-1 rounded-sm border border-base-border">
            {['All', 'Active', 'Funded'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                  filter === status 
                    ? 'bg-base-border text-white' 
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-base-dark border border-base-border overflow-hidden hover:border-gray-600 transition-colors group flex flex-col"
              >
                {/* Image Placeholder */}
                <div className="h-48 relative overflow-hidden bg-gray-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-base-dark to-transparent z-10" />
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                  />
                  <div className="absolute top-4 left-4 z-20 flex space-x-2">
                    <span className={`text-xs font-mono px-2 py-1 bg-black/80 backdrop-blur-sm border ${project.status === 'Funded' ? 'border-vidyut-pink text-vidyut-pink' : 'border-vidyut-blue text-vidyut-blue'}`}>
                      {project.status.toUpperCase()}
                    </span>
                    <span className="text-xs font-mono px-2 py-1 bg-black/80 backdrop-blur-sm border border-gray-700 text-gray-300">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6 flex-1">
                    {project.tools.map(tool => (
                      <span key={tool} className="text-xs font-mono bg-base-dark border border-gray-700 text-gray-300 px-2 py-1 rounded-full">
                        {tool}
                      </span>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
                        <span>DEV PROGRESS</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full h-1 bg-base-border">
                        <div 
                          className="h-full bg-gradient-to-r from-vidyut-blue to-vidyut-pink" 
                          style={{ width: `${project.progress}%` }} 
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-base-border">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-xs text-gray-400 space-x-1">
                          <Users size={14} />
                          <span>{project.team.length} Members</span>
                        </div>
                        {project.fundingAmount && (
                          <div className="flex items-center text-xs text-vidyut-saffron space-x-1">
                            <TrendingUp size={14} />
                            <span>{project.fundingAmount}</span>
                          </div>
                        )}
                      </div>
                      
                      <a href={project.pitchDeckUrl} className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
