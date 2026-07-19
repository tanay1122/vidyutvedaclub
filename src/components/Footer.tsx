import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-base-dark border-t border-base-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="mb-4">
              <Logo className="scale-90 origin-left" />
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              MIT ADT University's premier innovation club. We turn student prototypes into market-ready products through funding, mentorship, and engineering excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#projects" className="hover:text-white transition-colors">Project Hub</a></li>
              <li><a href="#investors" className="hover:text-white transition-colors">Investor Portal</a></li>
              <li><a href="#bounties" className="hover:text-white transition-colors">Club Bounties</a></li>
              <li><a href="#events" className="hover:text-white transition-colors">Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter / X</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-base-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-mono">
          <p>&copy; {new Date().getFullYear()} Vidyut Veda @ MIT ADT. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <span>Powered by Prototype-to-Product Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
