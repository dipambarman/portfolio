import { ProjectModal } from './components/ui/ProjectModal';
import { Navigation } from './components/layout/Navigation';
import { MenuDrawer } from './components/layout/MenuDrawer';
import HeroSection from './sections/01_Hero';
import AboutSection from './sections/02_About';
import WorkSection from './sections/03_Work';
import ContactSection from './sections/04_Contact';

function App() {
  return (
    <>
      <Navigation />
      <MenuDrawer />
      
      <div className="relative w-full min-h-screen bg-surface-void text-text-primary">
        {/* Subtle grain texture */}
        <div className="grain" />
        
        {/* Ambient glow */}
        <div className="ambient-glow" />

        {/* Main content — smooth scroll, no snapping */}
        <main className="relative z-10 w-full">
          <div id="hero"><HeroSection /></div>
          
          <div className="section-divider" />
          
          <div id="about"><AboutSection /></div>
          
          <div className="section-divider" />
          
          <div id="work"><WorkSection /></div>
          
          <div className="section-divider" />
          
          <div id="contact"><ContactSection /></div>
        </main>
        
        {/* Overlay Modals */}
        <ProjectModal />
      </div>
    </>
  );
}

export default App;
