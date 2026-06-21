import { useProjectStore } from '../../app/store/useProjectStore';

export function CaseStudyFooter() {
  const setActiveProject = useProjectStore((state) => state.setActiveProject);

  return (
    <div className="flex flex-col items-center justify-center gap-12 py-32 border-t border-surface-border mt-16 text-center">
      <div className="flex flex-col gap-4 items-center">
        <span className="type-system text-text-tertiary">END OF FILE // 02</span>
        <h2 className="type-heading text-text-primary max-w-2xl text-center">
          This is not just a point tracker. It is an <span className="text-energy-violet">enterprise microservices mesh</span> designed to scale corporate engagement.
        </h2>
      </div>

      <div className="flex gap-4">
        {/* Next project isn't built yet, so it can just close the modal or do nothing */}
        <button 
          onClick={() => setActiveProject(null)}
          className="px-8 py-4 bg-energy-violet text-surface-void font-bold type-system rounded hover:bg-energy-violet/90 transition-colors glow-2"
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
