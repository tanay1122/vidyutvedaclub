import React from 'react';
import { 
  Compass, 
  Target, 
  Bot, 
  Zap, 
  Brain, 
  Wifi, 
  Cpu, 
  Code, 
  Sparkles,
  BookOpen,
  Wrench,
  Trophy,
  Rocket,
  Users2,
  Radio,
  Cloud,
  ShieldCheck,
  Navigation,
  Factory,
  Layers
} from 'lucide-react';

export default function About() {
  const missionPoints = [
    {
      title: "Workshops & Training",
      description: "Organize technical workshops and hands-on training sessions.",
      icon: BookOpen,
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Industry-Ready Projects",
      description: "Build industry-ready projects in Robotics, AI, EV, IoT, and Embedded Systems.",
      icon: Wrench,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Hackathons & Competitions",
      description: "Encourage innovation through hackathons and competitions.",
      icon: Trophy,
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Research & Startups",
      description: "Support student-led research, startups, and patent development.",
      icon: Rocket,
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Industry & Mentorship",
      description: "Connect students with industry experts, mentors, and emerging technologies.",
      icon: Users2,
      color: "from-emerald-500 to-teal-500"
    }
  ];

  const focusAreas = [
    { name: "Robotics & Automation", emoji: "🤖", icon: Bot, color: "text-purple-400 border-purple-500/30 bg-purple-500/10 hover:border-purple-500/60" },
    { name: "Electric Vehicles (EV)", emoji: "⚡", icon: Zap, color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10 hover:border-yellow-500/60" },
    { name: "Artificial Intelligence & ML", emoji: "🧠", icon: Brain, color: "text-pink-400 border-pink-500/30 bg-pink-500/10 hover:border-pink-500/60" },
    { name: "Internet of Things (IoT)", emoji: "🌐", icon: Wifi, color: "text-blue-400 border-blue-500/30 bg-blue-500/10 hover:border-blue-500/60" },
    { name: "Software & Web Development", emoji: "💻", icon: Code, color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10 hover:border-cyan-500/60" },
    { name: "Embedded Systems", emoji: "🔌", icon: Cpu, color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10 hover:border-emerald-500/60" },
    { name: "Electronics & Communication", emoji: "📡", icon: Radio, color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10 hover:border-indigo-500/60" },
    { name: "Cloud Computing", emoji: "☁️", icon: Cloud, color: "text-sky-400 border-sky-500/30 bg-sky-500/10 hover:border-sky-500/60" },
    { name: "Cybersecurity", emoji: "🔒", icon: ShieldCheck, color: "text-red-400 border-red-500/30 bg-red-500/10 hover:border-red-500/60" },
    { name: "Drone & Autonomous Systems", emoji: "🛸", icon: Navigation, color: "text-teal-400 border-teal-500/30 bg-teal-500/10 hover:border-teal-500/60" },
    { name: "Industrial Automation", emoji: "🏭", icon: Factory, color: "text-amber-400 border-amber-500/30 bg-amber-500/10 hover:border-amber-500/60" },
    { name: "Research & Product Development", emoji: "🚀", icon: Rocket, color: "text-rose-400 border-rose-500/30 bg-rose-500/10 hover:border-rose-500/60" }
  ];

  return (
    <section id="about" className="py-24 bg-base-dark border-b border-gray-800/80 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-vidyut-purple/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-vidyut-pink/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-vidyut-purple/10 border border-vidyut-purple/30 text-vidyut-purple text-xs font-semibold tracking-widest uppercase mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Vidyut Veda</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Innovating. Building. <span className="bg-gradient-to-r from-vidyut-pink via-purple-400 to-vidyut-saffron bg-clip-text text-transparent">Leading.</span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed font-normal max-w-3xl mx-auto">
            <strong className="text-white font-semibold">Vidyut Veda</strong> is the official technical innovation club of <span className="text-white font-medium">MIT ADT University</span>, bringing together passionate students in Robotics, Electric Vehicles (EV), Artificial Intelligence, IoT, Embedded Systems, and Software Development. We provide a platform where ideas evolve into real-world engineering projects through innovation, teamwork, and hands-on learning.
          </p>
        </div>

        {/* Vision & Mission Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          
          {/* Our Vision Card (Left Column - 5 cols) */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-b from-gray-900/90 to-gray-900/40 border border-gray-800/80 hover:border-vidyut-purple/40 transition duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-vidyut-purple/20 border border-vidyut-purple/30 flex items-center justify-center text-vidyut-purple mb-6 shadow-inner">
                <Compass className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 flex items-center gap-2">
                Our Vision
              </h3>
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                To cultivate a community of innovative engineers and technology leaders who develop impactful solutions for real-world challenges through research, creativity, and interdisciplinary collaboration.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800/60 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>IMPACT-DRIVEN</span>
              <span>•</span>
              <span>INTERDISCIPLINARY</span>
              <span>•</span>
              <span>FUTURE-READY</span>
            </div>
          </div>

          {/* Our Mission Card (Right Column - 7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-gradient-to-b from-gray-900/90 to-gray-900/40 border border-gray-800/80 hover:border-vidyut-pink/40 transition duration-300 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-vidyut-pink/20 border border-vidyut-pink/30 flex items-center justify-center text-vidyut-pink shadow-inner">
                <Target className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Our Mission</h3>
                <p className="text-sm text-gray-400">Five pillars powering student success</p>
              </div>
            </div>

            <div className="space-y-4">
              {missionPoints.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx} 
                    className="flex items-start gap-4 p-3.5 rounded-xl bg-gray-900/60 border border-gray-800/60 hover:bg-gray-800/40 transition group"
                  >
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} text-white shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-200 text-sm leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Our Focus Areas Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-vidyut-pink/10 border border-vidyut-pink/30 text-vidyut-pink text-xs font-semibold tracking-wider uppercase mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Technical Spectrum</span>
            </div>
            <h3 className="text-3xl font-bold text-white">Our Focus Areas</h3>
            <p className="mt-2 text-sm text-gray-400">Deep technical specialization across cutting-edge engineering fields</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div 
                  key={index}
                  className={`p-5 rounded-2xl border ${area.color} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group backdrop-blur-sm`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl leading-none">{area.emoji}</span>
                    <div className="p-2 rounded-xl bg-gray-900/80 border border-gray-800 text-gray-200 group-hover:text-white transition">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h4 className="text-base font-semibold text-white group-hover:text-vidyut-purple transition-colors">
                    {area.name}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>

        {/* Impact Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-900/80 to-base-dark border border-gray-800 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-vidyut-purple mb-1">500+</div>
            <div className="text-gray-400 text-xs sm:text-sm font-medium">Active Club Members</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-vidyut-pink mb-1">12+</div>
            <div className="text-gray-400 text-xs sm:text-sm font-medium">Focus Areas</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 mb-1">25+</div>
            <div className="text-gray-400 text-xs sm:text-sm font-medium">National Awards & Projects</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 mb-1">40+</div>
            <div className="text-gray-400 text-xs sm:text-sm font-medium">Workshops & Events</div>
          </div>
        </div>

      </div>
    </section>
  );
}



