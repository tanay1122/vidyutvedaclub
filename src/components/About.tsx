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
            Pioneering Technical Excellence at <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">MIT ADT University</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Vidyut Veda is the premier robotics, EV, and technical innovation club dedicated to empowering engineering minds with hands-on research, real-world hardware building, and interdisciplinary collaboration.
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
              To create an ecosystem where student innovation transforms into high-impact technological solutions, fostering future leaders in Autonomous Systems, Electric Mobility, and Artificial Intelligence.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-vidyut-pink/50 transition duration-300">
            <div className="w-14 h-14 rounded-xl bg-vidyut-pink/20 flex items-center justify-center text-vidyut-pink mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed">
              Bridging the gap between classroom theory and industry-grade engineering by hosting hackathons, hardware workshops, funding student R&D projects, and participating in national engineering expos.
            </p>
          </div>
        </div>

        {/* Technical Domains Grid */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-10">Core Technical Domains</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
              <Cpu className="w-10 h-10 text-vidyut-purple mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">Robotics & ROS2</h4>
              <p className="text-gray-400 text-sm">Autonomous navigation, SLAM, drone kinematics, and ROS2 middleware development.</p>
            </div>

            <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
              <Zap className="w-10 h-10 text-yellow-400 mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">EV & Telemetry</h4>
              <p className="text-gray-400 text-sm">Battery management systems, CAN bus protocol, active thermal control, and motor controllers.</p>
            </div>

            <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
              <Radio className="w-10 h-10 text-vidyut-pink mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">Embedded IoT</h4>
              <p className="text-gray-400 text-sm">STM32, ESP32, custom PCB design, sensor fusion, and real-time operating systems (FreeRTOS).</p>
            </div>

            <div className="p-6 rounded-xl bg-gray-900/40 border border-gray-800/80 hover:bg-gray-800/50 transition">
              <Shield className="w-10 h-10 text-blue-400 mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">Edge AI & Perception</h4>
              <p className="text-gray-400 text-sm">Jetson Nano acceleration, YOLO object tracking, OpenCV pipelines, and computer vision.</p>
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
