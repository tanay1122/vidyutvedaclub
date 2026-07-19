import { ArrowRight, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';

export default function InvestorPortal() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    
    await fetch('/api/investors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="investors" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Metrics & Copy */}
          <div>
            <div className="inline-flex items-center space-x-2 text-vidyut-saffron mb-4 font-mono text-sm">
              <Zap size={16} />
              <span>INVESTOR PORTAL</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Back the Next Generation of Deep Tech.
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Get early access to vetted, university-backed prototypes ready for commercialization. Our rigorous prototype-to-market pipeline ensures you see only the most viable innovations.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="border border-base-border bg-base-card p-6">
                <div className="text-3xl font-display font-bold text-white mb-1">12+</div>
                <div className="text-sm text-gray-500 font-mono">PATENTS FILED</div>
              </div>
              <div className="border border-base-border bg-base-card p-6">
                <div className="text-3xl font-display font-bold text-white mb-1">$2.4M</div>
                <div className="text-sm text-gray-500 font-mono">RAISED TO DATE</div>
              </div>
              <div className="border border-base-border bg-base-card p-6">
                <div className="text-3xl font-display font-bold text-white mb-1">8</div>
                <div className="text-sm text-gray-500 font-mono">SPIN-OFF STARTUPS</div>
              </div>
              <div className="border border-base-border bg-base-card p-6 flex flex-col justify-center">
                <div className="flex items-center text-vidyut-pink space-x-2">
                  <BarChart3 size={20} />
                  <span className="font-semibold text-sm">View Full Report</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="border border-base-border bg-base-card p-8 md:p-10 relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ShieldCheck size={100} />
            </div>
            
            <h3 className="text-2xl font-display font-semibold mb-2">Request Investment Brief</h3>
            <p className="text-gray-400 text-sm mb-8">Access detailed pitch decks, technical whitepapers, and team backgrounds.</p>

            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/50 p-6 text-center">
                <h4 className="text-green-400 font-semibold mb-2">Request Received</h4>
                <p className="text-sm text-gray-300">Our partnership team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-mono uppercase">First Name</label>
                    <input name="firstName" required type="text" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 font-mono uppercase">Last Name</label>
                    <input name="lastName" required type="text" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-mono uppercase">Firm / Organization</label>
                  <input name="firm" required type="text" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-mono uppercase">Work Email</label>
                  <input name="email" required type="email" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-mono uppercase">Areas of Interest</label>
                  <select name="interests" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-vidyut-blue transition-colors appearance-none">
                    <option>Hardware & Robotics</option>
                    <option>Artificial Intelligence</option>
                    <option>Electric Vehicles</option>
                    <option>All Sectors</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-white text-black py-3 font-semibold mt-4 hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                  <span>Submit Request</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
