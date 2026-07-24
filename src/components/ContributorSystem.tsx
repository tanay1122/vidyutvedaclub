import { useState, useEffect } from 'react';
import { Briefcase, Code, Cpu } from 'lucide-react';
import { Task } from '../types';

export default function ContributorSystem({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const handleApply = (taskId: string) => {
    onOpenAuth();
  };

  const handleGeneralApply = () => {
    onOpenAuth();
  };

  return (
    <section id="bounties" className="py-24 border-t border-base-border bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Club Bounties</h2>
          <p className="text-gray-400">
            Are you an engineering student looking to build real products? Claim an open bounty, join a funded project team, and get your hands dirty.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {tasks.map((task) => (
            <div key={task.id} className="bg-base-card border border-base-border p-6 flex flex-col hover:border-vidyut-blue transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-vidyut-blue border border-vidyut-blue/30 bg-vidyut-blue/10 px-2 py-1">
                  {task.project}
                </span>
                <Briefcase size={16} className="text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{task.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-1">{task.description}</p>
              
              <div className="mb-6">
                <div className="text-xs text-gray-500 font-mono mb-2">REQUIRED SKILLS</div>
                <div className="flex flex-wrap gap-2">
                  {task.skills.map(skill => (
                    <span key={skill} className="text-xs bg-base-dark border border-gray-700 px-2 py-1 text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button onClick={() => handleApply(task.id)} className="w-full py-2.5 border border-base-border text-sm font-semibold hover:bg-white hover:text-black transition-colors">
                Apply for Task
              </button>
            </div>
          ))}
        </div>
        
        <div className="border border-base-border bg-base-card/50 p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-6 mb-6 md:mb-0">
            <div className="w-16 h-16 bg-vidyut-pink/10 border border-vidyut-pink flex items-center justify-center">
              <Code className="text-vidyut-pink" size={32} />
            </div>
            <div>
              <h4 className="text-lg font-semibold">General Application</h4>
              <p className="text-sm text-gray-400">Don't see a specific task? Submit your portfolio anyway.</p>
            </div>
          </div>
          <button onClick={handleGeneralApply} className="bg-vidyut-pink text-white px-6 py-3 font-semibold hover:bg-vidyut-pink/90 transition-colors whitespace-nowrap w-full md:w-auto">
            Submit Portfolio
          </button>
        </div>

      </div>
    </section>
  );
}
