import { Project, Event, Task } from './types';

export const mockProjects: Project[] = [
  {
    id: 'p1',
    title: 'AeroDrone X1',
    description: 'Autonomous drone swarm system for agricultural monitoring and pesticide distribution.',
    status: 'Funded',
    category: 'Robotics',
    fundingAmount: '$120,000',
    team: ['Rahul K.', 'Anjali M.', 'Dev S.'],
    progress: 85,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=1000',
    tools: ['ROS', 'C++', 'Python', 'STM32']
  },
  {
    id: 'p2',
    title: 'Veda AI Vision',
    description: 'Edge computing AI module for real-time defect detection in manufacturing pipelines.',
    status: 'Active',
    category: 'AI',
    team: ['Priya V.', 'Karan T.'],
    progress: 45,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=1000',
    tools: ['TensorFlow', 'OpenCV', 'Jetson Nano']
  },
  {
    id: 'p3',
    title: 'VoltRider Core',
    description: 'Next-gen solid-state battery management system for 2-wheeler EVs.',
    status: 'Funded',
    category: 'EV',
    fundingAmount: '$350,000',
    team: ['Amit B.', 'Neha R.', 'Siddharth J.', 'Rohan M.'],
    progress: 92,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1560742111-e6e22e960da1?auto=format&fit=crop&q=80&w=1000',
    tools: ['Altium', 'MATLAB', 'C', 'Simulink']
  },
  {
    id: 'p4',
    title: 'NeuroGrip Prosthetics',
    description: 'Affordable, 3D-printed bionic limb with neural interface feedback.',
    status: 'Active',
    category: 'Hardware',
    team: ['Meera K.', 'Varun D.'],
    progress: 60,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000',
    tools: ['SolidWorks', 'Arduino', '3D Printing']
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
    project: 'AeroDrone X1',
    role: 'Embedded C Developer',
    description: 'Need help optimizing PID loops for the new custom flight controller.',
    skills: ['C/C++', 'RTOS', 'Control Systems']
  },
  {
    id: 't2',
    title: 'UI/UX Designer',
    project: 'Veda AI Vision',
    role: 'Product Designer',
    description: 'Design the operator dashboard for the factory floor interface.',
    skills: ['Figma', 'Prototyping', 'User Research']
  },
  {
    id: 't3',
    title: 'Thermal Analysis Simulation',
    project: 'VoltRider Core',
    role: 'Mechanical Engineer',
    description: 'Run Ansys simulations on the new battery casing design.',
    skills: ['Ansys', 'Thermodynamics', 'CAD']
  }
];
