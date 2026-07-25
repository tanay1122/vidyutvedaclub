import React, { useEffect, useState } from 'react';
import { GalleryItem } from '../types';
import { Image as ImageIcon, Calendar, X } from 'lucide-react';

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['All', 'Workshops', 'Hackathons', 'Expos', 'Projects', 'Socials'];

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-950/90 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-vidyut-purple text-sm font-semibold tracking-wider uppercase px-3 py-1 bg-vidyut-purple/10 rounded-full border border-vidyut-purple/20">
            Moments & Highlights
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            Vidyut Veda <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">Event Gallery</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Glimpses into our technical expos, overnight hackathons, hardware builds, and student celebrations.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-vidyut-purple text-white shadow-lg shadow-vidyut-purple/20'
                  : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vidyut-purple"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:border-vidyut-purple/60 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-4 bg-gray-900/90">
                  <div className="flex items-center justify-between text-xs text-vidyut-pink mb-1">
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-vidyut-purple transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Modal */}
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="relative max-w-3xl w-full bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-gray-300 hover:text-white hover:bg-black transition"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="max-h-[60vh] overflow-hidden bg-black">
                <img src={activeItem.imageUrl} alt={activeItem.title} className="w-full h-full object-contain mx-auto" />
              </div>

              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-vidyut-purple/20 text-vidyut-purple text-xs font-semibold rounded-full mb-2">
                  {activeItem.category} • {activeItem.date}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{activeItem.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{activeItem.description}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
