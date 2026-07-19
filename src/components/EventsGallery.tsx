import { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { Event } from '../types';

export default function EventsGallery() {
  const [view, setView] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  const today = new Date().toISOString().split('T')[0];
  
  const upcomingEvents = events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const pastEvents = events.filter(e => e.date < today).sort((a, b) => b.date.localeCompare(a.date));

  const displayEvents = view === 'Upcoming' ? upcomingEvents : pastEvents;

  return (
    <section id="events" className="py-24 border-t border-base-border relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold">Club Events</h2>
          
          <div className="flex space-x-2 mt-6 md:mt-0 bg-base-dark p-1 rounded-sm border border-base-border">
            <button
              onClick={() => setView('Upcoming')}
              className={`px-6 py-1.5 text-sm font-medium transition-colors ${
                view === 'Upcoming' ? 'bg-white text-black' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setView('Past')}
              className={`px-6 py-1.5 text-sm font-medium transition-colors ${
                view === 'Past' ? 'bg-white text-black' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Past Gallery
            </button>
          </div>
        </div>

        {displayEvents.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-base-border">
            <p className="text-gray-500">No {view.toLowerCase()} events found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {displayEvents.map((event) => (
              <div key={event.id} className="group relative overflow-hidden border border-base-border">
                <div className="h-64 relative overflow-hidden bg-gray-900">
                  <div className="absolute inset-0 bg-black/40 z-10" />
                  <img 
                    src={event.imageUrl} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                  />
                  
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-vidyut-pink text-white text-xs font-semibold px-3 py-1 uppercase tracking-wider">
                      {event.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 bg-base-card border-t border-base-border">
                  <div className="flex items-center space-x-4 mb-3 text-xs font-mono text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} className="text-vidyut-saffron" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} className="text-vidyut-blue" />
                      <span>MIT ADT Campus</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{event.description}</p>
                  
                  {view === 'Upcoming' ? (
                    <button className="text-sm font-semibold hover:text-vidyut-pink transition-colors">
                      RSVP Now &rarr;
                    </button>
                  ) : (
                    <button className="text-sm font-semibold hover:text-vidyut-pink transition-colors">
                      View Gallery &rarr;
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
