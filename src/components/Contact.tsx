import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Globe } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-base-dark border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vidyut-purple text-sm font-semibold tracking-wider uppercase px-3 py-1 bg-vidyut-purple/10 rounded-full border border-vidyut-purple/20">
            Get In Touch
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            Contact <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">Vidyut Veda</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Have questions about joining, project sponsorship, or hosting workshops? Reach out to our core team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details & Map Info */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-vidyut-purple/20 text-vidyut-purple">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">Campus Location</h4>
                  <p className="text-sm text-gray-400 mt-0.5">
                    MIT ADT University, Loni Kalbhor, Rajbaug Campus, Pune, Maharashtra 412201
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-vidyut-pink/20 text-vidyut-pink">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">Email Us</h4>
                  <p className="text-sm text-gray-400 mt-0.5">contact@vidyutveda.in</p>
                  <p className="text-sm text-gray-400">president@vidyutveda.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">Student Helpline</h4>
                  <p className="text-sm text-gray-400 mt-0.5">+91 98765 43210 / +91 91234 56789</p>
                </div>
              </div>
            </div>

            {/* Quick Links Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-vidyut-purple/10 to-vidyut-pink/10 border border-vidyut-purple/30">
              <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Globe className="w-5 h-5 text-vidyut-pink" />
                Official Portal
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-3">
                Deployed and maintained by MIT ADT Robotics & Hardware Engineering Group.
              </p>
              <span className="text-xs font-mono text-vidyut-purple">https://vidyutveda.in</span>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-gray-900/80 border border-gray-800 shadow-xl">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                  <p className="text-gray-400 text-sm max-w-md mx-auto">
                    Thank you for contacting Vidyut Veda. Our team will review your query and respond via email within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-vidyut-purple text-white font-medium hover:bg-vidyut-purple/80 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-vidyut-purple" />
                    Send Us a Message
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Patil"
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rahul@mitadt.edu.in"
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">Subject *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Inquiry regarding RoboVedas Hackathon"
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">Your Message *</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your query or message here..."
                      className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50 shadow-lg shadow-vidyut-purple/25"
                  >
                    <Send className="w-5 h-5" />
                    {loading ? 'Submitting Message...' : 'Submit Message'}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
