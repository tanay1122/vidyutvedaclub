import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectHub from './components/ProjectHub';
import InvestorPortal from './components/InvestorPortal';
import ContributorSystem from './components/ContributorSystem';
import EventsGallery from './components/EventsGallery';
import Team from './components/Team';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-base-dark text-gray-200 selection:bg-vidyut-pink selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <ProjectHub />
        <InvestorPortal />
        <ContributorSystem />
        <Team />
        <EventsGallery />
      </main>

      <Footer />
    </div>
  );
}
