import { GlobalCanvas } from './three/canvas/GlobalCanvas';
import { CustomCursor } from './components/ui/CustomCursor';
import { ProjectModal } from './components/ui/ProjectModal';
import { Navigation } from './components/layout/Navigation';
import { MenuDrawer } from './components/layout/MenuDrawer';
import { useMouseTracker } from './app/hooks/useMouseTracker';
import { useScrollStore } from './app/store/useScrollStore';
import HeroSection from './sections/01_Hero';
import IdentitySection from './sections/02_Identity';
import EngineeringCoreSection from './sections/03_EngineeringCore';
import SmartCanteenSection from './sections/04_SmartCanteen';
import EmployeeRewardSection from './sections/05_EmployeeReward';
import DevLoopSection from './sections/10_DevLoop';
import EventManagementSection from './sections/06_EventManagement';
import ConnectedEcosystemSection from './sections/07_ConnectedEcosystem';
import CommandCenterSection from './sections/08_CommandCenter';
import ContactSection from './sections/09_Contact';

function App() {
  useMouseTracker();
  const setProgress = useScrollStore((state) => state.setProgress);

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const scrollHeight = target.scrollHeight - target.clientHeight;
    if (scrollHeight > 0) {
      setProgress(target.scrollTop / scrollHeight);
    }
  };

  return (
    <>
      <CustomCursor />
      <Navigation />
      <MenuDrawer />
      <div className="relative w-full h-screen bg-surface-void text-text-primary overflow-hidden">
        {/* WebGL Background stays fixed behind everything */}
        <GlobalCanvas />
        
        {/* Main scroll container with strict native CSS snapping */}
        <main 
          className="relative z-10 w-full h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
          onScroll={handleScroll}
        >
          {/* Each wrapper is at least 100vh and forces the scroll to snap to it */}
          <div id="hero" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><HeroSection /></div>
          <div id="identity" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><IdentitySection /></div>
          <div id="engineering-core" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><EngineeringCoreSection /></div>
          <div id="smart-canteen" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><SmartCanteenSection /></div>
          <div id="employee-reward" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><EmployeeRewardSection /></div>
          <div id="devloop" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><DevLoopSection /></div>
          <div id="event-management" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><EventManagementSection /></div>
          <div id="connected-ecosystem" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><ConnectedEcosystemSection /></div>
          <div id="command-center" className="w-full min-h-[100dvh] snap-start snap-always shrink-0 flex flex-col"><CommandCenterSection /></div>
          <div id="contact" className="w-full min-h-screen snap-start snap-always shrink-0 flex flex-col"><ContactSection /></div>
        </main>
        
        {/* Overlay Modals */}
        <ProjectModal />
      </div>
    </>
  );
}

export default App;
