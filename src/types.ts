export type ProjectStatus = 'Funded' | 'Active';
export type ProjectCategory = 'Robotics' | 'AI' | 'EV' | 'Hardware';

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  category: ProjectCategory;
  fundingAmount?: string;
  team: string[];
  progress: number;
  pitchDeckUrl: string;
  imageUrl: string;
  tools: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'Demo Day' | 'Workshop' | 'Seminar' | 'Hackathon' | 'Competition';
  description: string;
  imageUrl: string;
  location?: string;
  capacity?: number;
}

export interface Task {
  id: string;
  title: string;
  project: string;
  role: string;
  description: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface OfficeBearer {
  id: string;
  name: string;
  role: string; // e.g. 'President', 'Vice President', 'Tech Lead', 'Event Head'
  department: string;
  year: string;
  imageUrl: string;
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
}

export interface ClubMember {
  id: string;
  name: string;
  role: string;
  department: string;
  year: string;
  domain: 'Robotics' | 'AI & Data' | 'EV & Mobility' | 'Embedded Systems' | 'Web & App' | 'Design & Management';
  avatarUrl: string;
  achievements?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Workshops' | 'Hackathons' | 'Expos' | 'Projects' | 'Socials';
  imageUrl: string;
  date: string;
  description: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle?: string;
  studentName: string;
  studentEmail: string;
  prn: string;
  department: string;
  year: string;
  attended: boolean;
  certificateIssued: boolean;
  registeredAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
