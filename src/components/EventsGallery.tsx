import { useState, useEffect } from 'react';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { Event } from '../types';
import EventRegistrationModal from './EventRegistrationModal';

export default function EventsGallery() {
  const [view, setView] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  return (
    <section id="events" className="py-24 border-t border-gray-800 relative bg-base-dark">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <span className="text-vidyut-purple text-xs font-semibold uppercase tracking-wider px-3 py-1 bg-vidyut-purple/10 rounded-full border border-vidyut-purple/20">
              Technical Workshops & Expos
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Vidyut Veda <span className="text-vidyut-pink">Events</span></h2>
          </div>
          
          <div className="flex space-x-2 mt-6 md:mt-0 bg-gray-900 p-1.5 rounded-xl border border-gray-800">
            <button
              onClick={() => setView('Upcoming')}
              className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all ${
                view === 'Upcoming' ? 'bg-vidyut-purple text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              Upcoming & Active
            </button>
            <button
              onClick={() => setView('Past')}
              className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all ${
                view === 'Past' ? 'bg-vidyut-purple text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              All Events
            </button>
          </div>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-2xl">
            <p className="text-gray-400">Loading club events...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {events.map((event) => (
              <div key={event.id} className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/60 hover:border-vidyut-purple/50 transition duration-300">
                <div className="h-64 relative overflow-hidden bg-gray-950">
                  <div className="absolute inset-0 bg-black/40 z-10" />
                  <img 
                    src={event.imageUrl} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white text-xs font-extrabold px-3 py-1.5 uppercase tracking-wider rounded-full shadow">
                      {event.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 bg-gray-900/90">
                  <div className="flex flex-wrap items-center space-x-4 mb-3 text-xs font-mono text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} className="text-vidyut-pink" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} className="text-vidyut-purple" />
                      <span>{event.location || 'MIT ADT Campus'}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-vidyut-purple transition-colors">{event.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{event.description}</p>
                  
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg shadow-vidyut-purple/20"
                  >
                    <Ticket className="w-4 h-4" />
                    Register / Reserve Seat Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Registration Modal */}
      {selectedEvent && (
        <EventRegistrationModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </section>
  );
}
