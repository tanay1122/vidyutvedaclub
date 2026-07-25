import React from 'react';
import { Cpu, Zap, Radio, Shield, Award, Users, Target, Compass } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-base-dark border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vidyut-purple text-sm font-semibold tracking-wider uppercase px-3 py-1 bg-vidyut-purple/10 rounded-full border border-vidyut-purple/20">
            About Vidyut Veda
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
            Empowering Future Engineers Through Innovation and Technology <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">MIT ADT University</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Vidyut Veda is the official technical innovation club of MIT ADT University, bringing together passionate students in Robotics, Electric Vehicles (EV), Artificial Intelligence, IoT, Embedded Systems, and Software Development. We provide a platform where ideas evolve into real-world engineering projects through innovation, teamwork, and hands-on learning.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-vidyut-purple/50 transition duration-300">
            <div className="w-14 h-14 rounded-xl bg-vidyut-purple/20 flex items-center justify-center text-vidyut-purple mb-6">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-gray-400 leading-relaxed">
              To cultivate a community of innovative engineers and technology leaders who develop impactful solutions for real-world challenges through research, creativity, and interdisciplinary collaboration.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-vidyut-pink/50 transition duration-300">
            <div className="w-14 h-14 rounded-xl bg-vidyut-pink/20 flex items-center justify-center text-vidyut-pink mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed">
              Organize technical workshops and hands-on training sessions.
              Build industry-ready projects in Robotics, AI, EV, IoT, and Embedded Systems.
              Encourage innovation through hackathons and competitions.
              Support student-led research, startups, and patent development.
              Connect students with industry experts, mentors, and emerging technologies.
          </div>
        </div>

        {/* Technical Domains Grid */}
<div className="mb-20">
  <h3 className="text-2xl font-bold text-white text-center mb-10">
    Our Focus Areas
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* Robotics */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Cpu className="w-10 h-10 text-vidyut-purple mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Robotics & Automation
      </h4>
      <p className="text-gray-400 text-sm">
        Design and develop autonomous robots, drones, industrial automation, and intelligent robotic systems.
      </p>
    </div>

    {/* EV */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Zap className="w-10 h-10 text-yellow-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Electric Vehicles
      </h4>
      <p className="text-gray-400 text-sm">
        Explore electric mobility, battery management systems, motor control, charging technology, and sustainable transportation.
      </p>
    </div>

    {/* AI */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Shield className="w-10 h-10 text-blue-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Artificial Intelligence
      </h4>
      <p className="text-gray-400 text-sm">
        Build intelligent solutions using machine learning, computer vision, deep learning, and data-driven technologies.
      </p>
    </div>

    {/* Embedded */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Radio className="w-10 h-10 text-vidyut-pink mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        IoT & Embedded Systems
      </h4>
      <p className="text-gray-400 text-sm">
        Develop smart connected devices, embedded applications, sensor networks, and real-time systems.
      </p>
    </div>

    {/* Software */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Code className="w-10 h-10 text-green-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Software Development
      </h4>
      <p className="text-gray-400 text-sm">
        Build modern web, mobile, desktop, and cloud applications with scalable software engineering practices.
      </p>
    </div>

    {/* Electronics */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <CircuitBoard className="w-10 h-10 text-cyan-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Electronics & PCB Design
      </h4>
      <p className="text-gray-400 text-sm">
        Design electronic circuits, custom PCBs, embedded hardware, and innovative electronic prototypes.
      </p>
    </div>

    {/* Research */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Lightbulb className="w-10 h-10 text-orange-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Research & Innovation
      </h4>
      <p className="text-gray-400 text-sm">
        Encourage innovative thinking through research projects, patents, hackathons, and product development.
      </p>
    </div>

    {/* Leadership */}
    <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
      <Users className="w-10 h-10 text-indigo-400 mb-4" />
      <h4 className="text-xl font-semibold text-white mb-2">
        Leadership & Collaboration
      </h4>
      <p className="text-gray-400 text-sm">
        Foster teamwork, technical leadership, mentorship, and interdisciplinary collaboration through club activities.
      </p>
    </div>

  </div>
</div>
        {/* Key Achievements Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-gray-900 to-base-dark border border-gray-800 text-center">
          <div>
            <div className="text-4xl font-extrabold text-vidyut-purple mb-1">500+</div>
            <div className="text-gray-400 text-sm">Active Members</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-vidyut-pink mb-1">₹7.3L+</div>
            <div className="text-gray-400 text-sm">R&D Project Grants</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-blue-400 mb-1">25+</div>
            <div className="text-gray-400 text-sm">National Awards</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-yellow-400 mb-1">40+</div>
            <div className="text-gray-400 text-sm">Workshops & Events</div>
          </div>
        </div>

      </div>
    </section>
  );
}
