import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import OfficeBearers from './components/OfficeBearers';
import Members from './components/Members';
import EventsGallery from './components/EventsGallery';
import ProjectHub from './components/ProjectHub';
import Gallery from './components/Gallery';
import ProgressDashboard from './components/ProgressDashboard';
import QuizSection from './components/QuizSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminAuthModal from './components/admin/AdminAuthModal';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);

  const handleAdminToggle = () => {
    if (isAdminView) {
      // Exit Admin View
      setIsAdminView(false);
    } else {
      // Prompt auth if not authenticated as admin yet
      if (isAdminAuthenticated) {
        setIsAdminView(true);
      } else {
        setIsAdminAuthModalOpen(true);
      }
    }
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsAdminView(true);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setIsAdminView(false);
  };

  return (
    <div className="min-h-screen bg-base-dark text-gray-200 selection:bg-vidyut-pink selection:text-white pt-20">
      <Navbar 
        onOpenAuth={() => setIsAuthOpen(true)} 
        isAdminView={isAdminView}
        onToggleAdminView={handleAdminToggle}
      />
      
      {isAdminView && isAdminAuthenticated ? (
        <main>
          <AdminDashboard onLogout={handleAdminLogout} />
        </main>
      ) : (
        <main>
          <Hero onJoinClub={() => setIsAuthOpen(true)} />
          <About />
          <OfficeBearers />
          <Members />
          <EventsGallery />
          <ProjectHub />
          <Gallery />
          <ProgressDashboard />
          <QuizSection onOpenAuth={() => setIsAuthOpen(true)} />
          <Contact />
        </main>
      )}

      <Footer />
      
      {/* Member Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      {/* Restricted Admin Auth Modal */}
      <AdminAuthModal 
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />
    </div>
  );
}
