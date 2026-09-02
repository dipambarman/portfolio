import { useProjectStore } from '../../app/store/useProjectStore';

export function CaseStudyFooter() {
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  return (
    <div className="flex flex-col items-center justify-center gap-12 py-32 border-t border-surface-border mt-16 text-center">
      <div className="flex flex-col gap-4 items-center">
        <span className="type-system text-text-tertiary">END OF FILE // 04</span>
        <h2 className="type-heading text-text-primary max-w-2xl text-center">
          This project evolved from a simple full-stack app into a <span className="text-warning">highly decoupled microservices ecosystem</span>.
        </h2>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setActiveProject(null)}
          className="px-8 py-4 bg-warning text-surface-void font-bold type-system rounded hover:bg-warning/90 transition-colors glow-2"
        >
          FINISH TOUR
        </button>
        <button 
          onClick={() => setActiveProject(null)}
          className="px-8 py-4 bg-surface-base text-text-primary border border-surface-border type-system rounded hover:bg-surface-elevated transition-colors"
        >
          BACK TO SYSTEMS
        </button>
      </div>
    </div>
  );
}
