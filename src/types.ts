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
  type: 'Demo Day' | 'Workshop' | 'Seminar';
  description: string;
  imageUrl: string;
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

