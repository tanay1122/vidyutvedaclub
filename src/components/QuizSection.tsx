import { motion } from 'framer-motion';
import { Brain, ExternalLink, Play } from 'lucide-react';

export default function QuizSection() {
  const QUIZ_URL = "https://wayground.com/join?source=marketing_page_nav_btn&feat=school-plan-quote&pageSource=marketing";

  return (
    <section id="quizzes" className="py-24 bg-[#050505] border-t border-base-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center space-x-2 mb-4">
          <Brain className="text-vidyut-blue" size={24} />
          <h2 className="text-vidyut-blue font-semibold uppercase tracking-wider text-sm">
            Interactive Hub
          </h2>
        </div>

        <div className="bg-base-dark border border-base-border p-8 md:p-12 rounded-sm relative overflow-hidden">
          {/* Subtle background gradient glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-vidyut-blue/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
              Vidyut Veda Quiz
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Test your knowledge and compete with others on our dedicated interactive quiz portal. 
              Click below to jump straight into the challenge.
            </p>

            <motion.a
              href={QUIZ_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center space-x-3 bg-vidyut-blue hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-sm transition-colors text-lg shadow-lg shadow-vidyut-blue/20"
            >
              <Play size={20} className="fill-current" />
              <span>Vidyut Veda Quiz</span>
              <ExternalLink size={18} className="ml-1 opacity-80" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
