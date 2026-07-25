import React, { useState } from 'react';
import { Event } from '../types';
import { X, Calendar, MapPin, CheckCircle2, User, Mail, Hash, BookOpen } from 'lucide-react';

interface Props {
  event: Event | null;
  onClose: () => void;
}

export default function EventRegistrationModal({ event, onClose }: Props) {
  const [formData, setFormData] = useState({
    studentName: '',
    studentEmail: '',
    prn: '',
    department: 'Electronics & Communication (ECE)',
    year: '3rd Year'
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Save registration in backend database
      const regRes = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: event.id,
          eventTitle: event.title,
          ...formData
        })
      });

      // 2. Trigger automated confirmation email endpoint
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: formData.studentEmail,
          subject: `Registration Confirmed: ${event.title}`,
          type: 'EVENT_REGISTRATION_CONFIRMATION',
          body: `Hi ${formData.studentName},\n\nYour seat for "${event.title}" on ${event.date} has been confirmed.\nPRN: ${formData.prn}\nDepartment: ${formData.department}\n\nSee you at the venue!`
        })
      });

      if (regRes.ok) {
        setSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative max-w-lg w-full bg-gray-900 rounded-2xl border border-gray-800 p-6 sm:p-8 shadow-2xl">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition p-1 rounded-lg bg-gray-800/50 hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-white">Seat Registered!</h3>
            <p className="text-sm text-gray-300">
              You are successfully registered for <span className="text-vidyut-pink font-semibold">{event.title}</span>.
            </p>
            <p className="text-xs text-gray-400 bg-gray-950 p-3 rounded-xl border border-gray-800">
              A confirmation email has been dispatched to <strong className="text-white">{formData.studentEmail}</strong>. Present your PRN at the venue for attendance marking.
            </p>
            <button
              onClick={onClose}
              className="w-full mt-4 py-3 rounded-xl bg-vidyut-purple text-white font-bold hover:bg-vidyut-purple/90 transition"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold px-2.5 py-1 bg-vidyut-purple/20 text-vidyut-purple rounded-full">
                {event.type} Registration
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">{event.title}</h3>
              <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-vidyut-pink" />
                  {event.date}
                </span>
                {event.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-vidyut-purple" />
                    {event.location}
                  </span>
                )}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Student Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    placeholder="e.g. Tanay Kulkarni"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    required
                    value={formData.studentEmail}
                    onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                    placeholder="e.g. student@mitadt.edu.in"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">PRN Number *</label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      required
                      value={formData.prn}
                      onChange={(e) => setFormData({ ...formData, prn: e.target.value })}
                      placeholder="PRN2024..."
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Current Year *</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-3 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="Final Year">Final Year</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Branch / Department *</label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white font-bold hover:opacity-90 transition disabled:opacity-50 shadow-lg shadow-vidyut-purple/20"
              >
                {loading ? 'Confirming Seat...' : 'Confirm Registration'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
