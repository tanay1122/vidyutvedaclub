import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';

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
import AchievementsGallery from './components/AchievementsGallery';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminAuthModal from './components/admin/AdminAuthModal';

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  // Modal & View States
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);

  // Section Visibility State
  const [sections, setSections] = useState<Record<string, boolean>>({
    hero: true,
    about: true,
    officeBearers: true,
    members: true,
    events: true,
    projects: true,
    gallery: true,
    progress: true,
    quiz: true,
    achievements: true,
    contact: true,
  });

  // Listen for Firebase authentication changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        console.log("Logged in:", firebaseUser.displayName || firebaseUser.email);
      } else {
        console.log("User logged out");
      }
    });

    return () => unsubscribe();
  }, []);

  // Section Toggle Handler
  const handleToggleSection = (sectionKey: string) => {
    setSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  // Admin Toggle Handler
  const handleAdminToggle = () => {
    if (isAdminView) {
      setIsAdminView(false);
    } else {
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
        user={user}
      />

      {isAdminView && isAdminAuthenticated ? (
        <main>
          <AdminDashboard
            onLogout={handleAdminLogout}
            sections={sections}
            onToggleSection={handleToggleSection}
          />
        </main>
      ) : (
        <main>
          {sections.hero && <Hero onJoinClub={() => setIsAuthOpen(true)} />}
          {sections.about && <About />}
          {sections.officeBearers && <OfficeBearers />}
          {sections.members && <Members />}
          {sections.events && <EventsGallery />}
          {sections.achievements && <AchievementsGallery />}
          {sections.projects && <ProjectHub />}
          {sections.gallery && <Gallery />}
          {sections.progress && <ProgressDashboard />}
          {sections.quiz && <QuizSection onOpenAuth={() => setIsAuthOpen(true)} />}
          {sections.contact && <Contact />}
        </main>
      )}

      <Footer />

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <AdminAuthModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />
    </div>
  );
}
