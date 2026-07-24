import { Project, Event, Task, Achievement } from './types';

export const mockProjects: Project[] = [
  {
    id: 'p5',
    title: 'Agribot',
    description: 'ai powered grass cutting',
    status: 'Funded',
    category: 'Robotics',
    fundingAmount: '500000+ rs',
    team: ['Aditya S.', 'Pooja R.', 'Karan M.', 'Sneha P.'],
    progress: 80,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1623810459521-1b1567ba0534?auto=format&fit=crop&q=80&w=1000',
    tools: ['ROS', 'Python', 'Computer Vision']
  },
  {
    id: 'p6',
    title: 'Arogya Vision',
    description: 'AI-powered diagnostics system for rural healthcare centers.',
    status: 'Funded',
    category: 'AI',
    fundingAmount: '500000+ rs',
    team: ['Dr. Sharma', 'Ravi T.', 'Neha G.', 'Vikas L.'],
    progress: 95,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000',
    tools: ['TensorFlow', 'React', 'Node.js']
  },
  {
    id: 'p7',
    title: 'Disease Detection & Precision Spraying',
    description: 'AI system for detecting plant diseases and performing targeted pesticide spraying.',
    status: 'Active',
    category: 'Agriculture',
    fundingAmount: null,
    progress: 55,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1530836369250-ef71a3fc5ecf?auto=format&fit=crop&q=80&w=1000',
    tools: ['Computer Vision', 'ROS', 'IoT'],
    team: ['Priya K.', 'Rahul S.']
  },
  {
    id: 'p8',
    title: 'Industrial Surveillance Bot',
    description: 'Autonomous ground vehicle for routine inspection and security patrols in industrial environments.',
    status: 'Active',
    category: 'Robotics',
    fundingAmount: null,
    progress: 40,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000',
    tools: ['LIDAR', 'Slam', 'C++'],
    team: ['Vikram D.']
  }
];

export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'Spring Demo Day 2026',
    date: '2026-08-15',
    type: 'Demo Day',
    description: 'Top 10 prototypes pitching to tier-1 Indian VCs.',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'e2',
    title: 'Embedded Systems Workshop',
    date: '2026-07-25',
    type: 'Workshop',
    description: 'Hands-on session with STM32 microcontrollers and RTOS.',
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'e3',
    title: 'Founder Series: Scaling Hardware',
    date: '2026-05-10',
    type: 'Seminar',
    description: 'Guest lecture by Ather Energy co-founders.',
    imageUrl: 'https://images.unsplash.com/photo-1475721025505-11751d38865e?auto=format&fit=crop&q=80&w=1000'
  }
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Firmware Engineer Needed',
    project: 'Agribot',
    role: 'Embedded C Developer',
    description: 'Need help optimizing PID loops for the new custom flight controller.',
    skills: ['C/C++', 'RTOS', 'Control Systems']
  },
  {
    id: 't2',
    title: 'UI/UX Designer',
    project: 'Arogya Vision',
    role: 'Product Designer',
    description: 'Design the operator dashboard for the factory floor interface.',
    skills: ['Figma', 'Prototyping', 'User Research']
  },
  {
    id: 't3',
    title: 'Thermal Analysis Simulation',
    project: 'Disease Detection & Precision Spraying',
    role: 'Mechanical Engineer',
    description: 'Run Ansys simulations on the new battery casing design.',
    skills: ['Ansys', 'Thermodynamics', 'CAD']
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: 'a1',
    title: 'Internal SIH Winner',
    description: 'Secured first place in the internal Smart India Hackathon for developing an AI-driven disaster management solution.',
    imageUrl: '/sih-winner.jpg'
  },
  {
    id: 'a2',
    title: 'SIH Joint Winner',
    description: 'Joint winners at the national Smart India Hackathon finals for our innovative hardware prototype.',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'a3',
    title: 'Project Expo Winner',
    description: 'Awarded best project at the Annual Tech Project Expo for the AeroDrone X1 swarm system.',
    imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'a4',
    title: 'Idea Entrepreneurship Innovation Winner',
    description: 'Won the top prize at the Idea Entrepreneurship Innovation Competition for our sustainable energy startup idea.',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1000'
  }
];
