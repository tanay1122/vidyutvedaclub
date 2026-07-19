import { Users, Cpu, Palette, Megaphone, Zap } from 'lucide-react';

const departments = [
  {
    name: "Core Committee",
    icon: <Zap size={20} className="text-vidyut-saffron" />,
    roles: ["President", "Vice President", "Secretary", "Joint Secretary", "Treasurer"]
  },
  {
    name: "Technical & Innovation",
    icon: <Cpu size={20} className="text-vidyut-blue" />,
    roles: [
      "Technical Lead", "AI & ML Lead", "Robotics & Embedded Lead", "IoT Lead", 
      "Web/App Development Lead", "Research & Innovation Lead", "AI Research Lead",
      "Open Source Lead", "Cloud Computing Lead", "Cybersecurity Lead",
      "CAD & PCB Design Lead", "Drone Technology Lead", "3D Printing & Prototyping Lead",
      "Edge AI Lead", "Data Science Lead", "Innovation & Patent Lead", "Startup & Incubation Lead"
    ]
  },
  {
    name: "Operations",
    icon: <Users size={20} className="text-vidyut-pink" />,
    roles: ["Event Lead", "Workshop Lead", "Sponsorship Lead", "Logistics Lead", "GitHub Administrator"]
  },
  {
    name: "Creative",
    icon: <Palette size={20} className="text-purple-500" />,
    roles: ["PR Head", "Social Media Lead", "Design Lead", "UI/UX Design Lead", "Content Lead", "Photography & Video Lead"]
  },
  {
    name: "Community",
    icon: <Megaphone size={20} className="text-green-500" />,
    roles: ["Membership Lead", "Student Engagement Lead", "Industry Relations Lead"]
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-base-dark border-t border-base-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Leadership & Committees</h2>
          <p className="text-gray-400">
            The driving force behind Vidyut Veda. Our structured departments ensure every prototype receives the technical, operational, and creative support it needs to scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {departments.map((dept, index) => (
            <div key={index} className="bg-base-card border border-base-border p-8 hover:border-gray-600 transition-colors">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-base-border">
                <div className="p-2 bg-base-dark rounded-md border border-base-border">
                  {dept.icon}
                </div>
                <h3 className="text-2xl font-display font-semibold">{dept.name}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {dept.roles.map(role => (
                  <span key={role} className="text-sm font-medium bg-base-dark border border-gray-800 text-gray-300 px-3 py-1.5 rounded-sm hover:text-white hover:border-gray-600 transition-colors cursor-default">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
