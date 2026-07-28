import { Project, Event, Task, OfficeBearer, ClubMember, GalleryItem, EventRegistration, Achievement } from './types';

export const mockProjects: Project[] = [
  {
    id: 'p1',
    title: 'Autonomous Agricultural Rover (Veda-Bot)',
    description: 'An AI-powered autonomous rover built for real-time soil health monitoring, weed detection, and precision spraying in complex crop fields.',
    status: 'Funded',
    category: 'Robotics',
    fundingAmount: '₹2,50,000',
    team: ['Aarav Sharma', 'Siddharth Patil', 'Tanay Kulkarni'],
    progress: 85,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    tools: ['ROS2', 'Python', 'YOLOv8', 'Raspberry Pi', 'OpenCV']
  },
  {
    id: 'p2',
    title: 'Smart EV Battery Management System (BMS)',
    description: 'Next-generation telemetry-enabled BMS with cell balancing algorithms, state-of-charge prediction, and active thermal runaway detection.',
    status: 'Active',
    category: 'EV',
    fundingAmount: '₹1,80,000',
    team: ['Priya Deshmukh', 'Rohan Mehta', 'Neha Joshi'],
    progress: 60,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1558441719-aa34ff501f2a?auto=format&fit=crop&w=800&q=80',
    tools: ['CAN Bus', 'C++', 'STM32', 'MATLAB', 'Grafana']
  },
  {
    id: 'p3',
    title: 'Edge AI Drone for Disaster Search & Rescue',
    description: 'Custom quadcopter with onboard Jetson Nano for thermal human detection and real-time mapping during natural emergencies.',
    status: 'Active',
    category: 'AI',
    fundingAmount: '₹3,00,000',
    team: ['Aditya Verma', 'Isha Kulkarni', 'Saurabh More'],
    progress: 45,
    pitchDeckUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
    tools: ['PX4 Flight Controller', 'Jetson Orin', 'TensorRT', 'C++']
  }
];

export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'RoboVedas 2026: National Robotics Hackathon',
    date: 'August 15, 2026',
    type: 'Hackathon',
    description: '36-hour intense hardware and software hackathon challenging students to build autonomous bots and smart EV prototypes.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    location: 'MIT ADT Dome Auditorium, Pune',
    capacity: 250
  },
  {
    id: 'e2',
    title: 'Hands-on ROS2 & Drone Telemetry Workshop',
    date: 'September 02, 2026',
    type: 'Workshop',
    description: 'Interactive session covering Robot Operating System 2 fundamentals, publisher-subscriber architecture, and Gazebo simulations.',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    location: 'Lab 402, Electronics Block',
    capacity: 60
  },
  {
    id: 'e3',
    title: 'Industry Speaker Session: Future of EV Powertrains',
    date: 'September 20, 2026',
    type: 'Seminar',
    description: 'Keynote by EV industry veterans discussing motor controller design, battery safety standards, and career roadmaps.',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    location: 'Main Conference Hall',
    capacity: 150
  }
];

export const mockOfficeBearers: OfficeBearer[] = [
  {
    id: 'ob1',
    name: 'Tanay Kulkarni',
    role: 'President & Founder',
    department: 'Electronics & Communication Engg.',
    year: 'Final Year',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com/tanay1122',
    email: 'tanay@vidyutveda.in'
  },
  {
    id: 'ob2',
    name: 'Ananya Deshmukh',
    role: 'Vice President',
    department: 'Robotics & Automation Engg.',
    year: 'Final Year',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'ananya@vidyutveda.in'
  },
  {
    id: 'ob3',
    name: 'Aarav Sharma',
    role: 'Technical Lead (Robotics)',
    department: 'Mechanical & Automation Engg.',
    year: 'Third Year',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'aarav@vidyutveda.in'
  },
  {
    id: 'ob4',
    name: 'Priya Mehta',
    role: 'EV Domain Lead',
    department: 'Electrical Engineering',
    year: 'Third Year',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'priya@vidyutveda.in'
  }
];

export const mockMembers: ClubMember[] = [
  {
    id: 'm1',
    name: 'Rohan Patil',
    role: 'Core Hardware Developer',
    department: 'ECE',
    year: '2nd Year',
    domain: 'Embedded Systems',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    achievements: ['1st Place Smart India Hackathon', 'PCB Design Specialist']
  },
  {
    id: 'm2',
    name: 'Sneha Rao',
    role: 'AI & Perception Engineer',
    department: 'Computer Science',
    year: '3rd Year',
    domain: 'AI & Data',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
    achievements: ['YOLO Model Optimization Lead', 'Published IEEE Paper']
  },
  {
    id: 'm3',
    name: 'Vikram Joshi',
    role: 'Chassis & Dynamics Specialist',
    department: 'Robotics & Automation',
    year: '2nd Year',
    domain: 'Robotics',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    achievements: ['SolidWorks Certified Professional', 'Veda-Bot Mechanical Design']
  },
  {
    id: 'm4',
    name: 'Neha Kulkarni',
    role: 'Full Stack Web Developer',
    department: 'IT',
    year: '3rd Year',
    domain: 'Web & App',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    achievements: ['Vidyut Veda Portal Creator', 'Firebase & Postgres Expert']
  }
];

export const mockGallery: GalleryItem[] = [
  {
    id: 'g1',
    title: 'National Robotics Expo 2025 Demonstration',
    category: 'Expos',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    date: 'Dec 2025',
    description: 'Demonstrating autonomous obstacle navigation to visiting delegates and faculty.'
  },
  {
    id: 'g2',
    title: 'Hands-on Soldering & Circuit Prototyping Workshop',
    category: 'Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    date: 'Nov 2025',
    description: 'Students learning SMD component assembly and PCB debugging.'
  },
  {
    id: 'g3',
    title: 'EV Battery Management Testing Session',
    category: 'Projects',
    imageUrl: 'https://images.unsplash.com/photo-1558441719-aa34ff501f2a?auto=format&fit=crop&w=800&q=80',
    date: 'Jan 2026',
    description: 'Testing 48V Lithium-ion cell telemetry and active balancing firmware.'
  },
  {
    id: 'g4',
    title: 'Annual Vidyut Veda Hackathon Prize Distribution',
    category: 'Hackathons',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    date: 'Feb 2026',
    description: 'Awarding trophies and seed capital grants to winning hardware teams.'
  }
];

export const mockRegistrations: EventRegistration[] = [
  {
    id: 'r1',
    eventId: 'e1',
    eventTitle: 'RoboVedas 2026: National Robotics Hackathon',
    studentName: 'Siddharth More',
    studentEmail: 'siddharth@mitadt.edu.in',
    prn: 'PRN20240982',
    department: 'ECE',
    year: '3rd Year',
    attended: true,
    certificateIssued: true,
    registeredAt: '2026-07-20 10:15 AM'
  },
  {
    id: 'r2',
    eventId: 'e1',
    eventTitle: 'RoboVedas 2026: National Robotics Hackathon',
    studentName: 'Anika Roy',
    studentEmail: 'anika.r@mitadt.edu.in',
    prn: 'PRN20240983',
    department: 'CSE',
    year: '2nd Year',
    attended: false,
    certificateIssued: false,
    registeredAt: '2026-07-21 02:40 PM'
  },
  {
    id: 'r3',
    eventId: 'e2',
    eventTitle: 'Hands-on ROS2 & Drone Telemetry Workshop',
    studentName: 'Devansh Deshpande',
    studentEmail: 'devansh@mitadt.edu.in',
    prn: 'PRN20240984',
    department: 'Robotics',
    year: '3rd Year',
    attended: true,
    certificateIssued: false,
    registeredAt: '2026-07-22 11:05 AM'
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: 'a1',
    title: 'Winners Smart India Hackathon 2025',
    description:
      'Winners of Smart India Hackathon 2025, along with a ₹50,000 prize award.',
    imageUrl: '/images/achievements/SIH Winner.jpg'
  },
  {
    id: 'a2',
    title: '1st Prize - IEIL Expo 2025',
    description:
      'Securing 1st Prize at the IEIL (Innovation, Entrepreneurship & Idea Lab) Exhibition Expo 2025 held at MIT ADT University, Pune.',
    imageUrl: '/images/achievements/leil Winner.jpg'
  },
  {
    id: 'a3',
    title: '2nd Runner-Up SIH 2025',
    description:
      'Securing the 2nd Runner-Up position at the University Level of Smart India Hackathon 2025.',
    imageUrl: '/images/achievements/sih 2nd runnerup.jpg'
  }
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'ROS2 Navigation Stack Tuning',
    project: 'Autonomous Agricultural Rover',
    role: 'Robotics Engineer',
    description: 'Tune TEB local planner and Costmap parameters for tight agricultural row navigation.',
    skills: ['ROS2', 'C++', 'SLAM']
  },
  {
    id: 't2',
    title: 'Thermal Camera OpenCV Pipeline',
    project: 'Edge AI Drone',
    role: 'Computer Vision Engineer',
    description: 'Implement real-time bounding box tracking for heat anomalies in disaster zones.',
    skills: ['Python', 'OpenCV', 'TensorRT']
  }
];
