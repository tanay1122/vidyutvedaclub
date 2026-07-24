import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectHub from './components/ProjectHub';
import InvestorPortal from './components/InvestorPortal';
import ContributorSystem from './components/ContributorSystem';
import EventsGallery from './components/EventsGallery';
import AchievementsGallery from './components/AchievementsGallery';
import ProgressDashboard from './components/ProgressDashboard';
import QuizSection from './components/QuizSection';
import Team from './components/Team';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-base-dark text-gray-200 selection:bg-vidyut-pink selection:text-white">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      
      <main>
        <Hero onJoinClub={() => setIsAuthOpen(true)} />
        <ProjectHub />
        <InvestorPortal />
        <ContributorSystem onOpenAuth={() => setIsAuthOpen(true)} />
        <ProgressDashboard />
        <QuizSection onOpenAuth={() => setIsAuthOpen(true)} />
        <AchievementsGallery />
        <Team />
        <EventsGallery />
      </main>

      <Footer />
      
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}
