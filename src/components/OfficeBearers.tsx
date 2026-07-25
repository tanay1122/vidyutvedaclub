import React, { useEffect, useState } from 'react';
import { OfficeBearer } from '../types';
import { Linkedin, Github, Mail, ShieldCheck } from 'lucide-react';

export default function OfficeBearers() {
  const [bearers, setBearers] = useState<OfficeBearer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/office-bearers')
      .then((res) => res.json())
      .then((data) => {
        setBearers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section id="office-bearers" className="py-20 bg-gray-950/80 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vidyut-purple text-sm font-semibold tracking-wider uppercase px-3 py-1 bg-vidyut-purple/10 rounded-full border border-vidyut-purple/20">
            Leadership
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            Meet Our <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">Office Bearers</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            The visionary student council guiding Vidyut Veda's technical divisions, event operations, and research projects.
          </p>
        </div>

        {/* Office Bearers Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vidyut-purple"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bearers.map((bearer) => (
              <div 
                key={bearer.id} 
                className="group relative bg-gray-900/60 rounded-2xl p-6 border border-gray-800 hover:border-vidyut-purple/50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full border-2 border-vidyut-purple/40 group-hover:border-vidyut-pink transition-colors">
                  <img 
                    src={bearer.imageUrl} 
                    alt={bearer.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-white group-hover:text-vidyut-purple transition-colors">
                    {bearer.name}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 mt-1 px-3 py-0.5 rounded-full bg-vidyut-purple/10 text-vidyut-purple text-xs font-semibold border border-vidyut-purple/20">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {bearer.role}
                  </div>
                  
                  <p className="mt-3 text-sm text-gray-400">{bearer.department}</p>
                  <p className="text-xs text-gray-500">{bearer.year}</p>

                  {/* Social Links */}
                  <div className="flex justify-center gap-3 mt-5 pt-4 border-t border-gray-800 text-gray-400">
                    {bearer.linkedinUrl && (
                      <a href={bearer.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-vidyut-purple transition-colors">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {bearer.githubUrl && (
                      <a href={bearer.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {bearer.email && (
                      <a href={`mailto:${bearer.email}`} className="hover:text-vidyut-pink transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
