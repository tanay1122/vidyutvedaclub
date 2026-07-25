import React, { useEffect, useState } from 'react';
import { ClubMember } from '../types';
import { Search, Award, Code, Cpu, Zap, Globe } from 'lucide-react';

export default function Members() {
  const [members, setMembers] = useState<ClubMember[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/members')
      .then((res) => res.json())
      .then((data) => {
        setMembers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const domains = ['All', 'Robotics', 'AI & Data', 'EV & Mobility', 'Embedded Systems', 'Web & App'];

  const filteredMembers = members.filter((m) => {
    const matchesDomain = selectedDomain === 'All' || m.domain === selectedDomain;
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  return (
    <section id="members" className="py-20 bg-base-dark border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-vidyut-pink text-sm font-semibold tracking-wider uppercase px-3 py-1 bg-vidyut-pink/10 rounded-full border border-vidyut-pink/20">
            Community
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            Club <span className="bg-gradient-to-r from-vidyut-pink to-vidyut-purple bg-clip-text text-transparent">Members Directory</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Explore our passionate student engineers, developers, and researchers driving innovations across all domains.
          </p>
        </div>

        {/* Filter and Search controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
          
          {/* Domain tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {domains.map((dom) => (
              <button
                key={dom}
                onClick={() => setSelectedDomain(dom)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  selectedDomain === dom 
                    ? 'bg-vidyut-purple text-white shadow-lg shadow-vidyut-purple/20' 
                    : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search member or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-vidyut-purple"
            />
          </div>

        </div>

        {/* Members Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vidyut-pink"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMembers.map((m) => (
              <div key={m.id} className="bg-gray-900/40 rounded-xl p-5 border border-gray-800/80 hover:border-vidyut-pink/40 transition">
                <div className="flex items-center gap-4 mb-3">
                  <img src={m.avatarUrl} alt={m.name} className="w-14 h-14 rounded-full object-cover border border-gray-700" />
                  <div>
                    <h4 className="text-lg font-bold text-white">{m.name}</h4>
                    <span className="text-xs font-semibold text-vidyut-pink">{m.role}</span>
                  </div>
                </div>

                <div className="text-xs text-gray-400 space-y-1 mb-4">
                  <p><strong className="text-gray-300">Dept:</strong> {m.department} ({m.year})</p>
                  <p><strong className="text-gray-300">Domain:</strong> {m.domain}</p>
                </div>

                {m.achievements && m.achievements.length > 0 && (
                  <div className="pt-3 border-t border-gray-800/80">
                    <div className="text-xs font-semibold text-gray-400 mb-1.5 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-yellow-400" />
                      Key Highlights
                    </div>
                    <ul className="space-y-1">
                      {m.achievements.map((ach, idx) => (
                        <li key={idx} className="text-[11px] text-gray-400 bg-gray-800/40 px-2 py-0.5 rounded border border-gray-800">
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
