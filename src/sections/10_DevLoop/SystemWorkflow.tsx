const events = [
  { id: '01', title: 'Authentication & Profiles', desc: 'Secure user registration and login via Laravel Breeze. Full profile management with avatar, bio, skills, GitHub links, and social connections.', status: 'emerald' },
  { id: '02', title: 'Project Management', desc: 'Full CRUD for projects with team assignment, progress tracking, and activity timelines. Eloquent relationships manage complex project-member associations.', status: 'violet' },
  { id: '03', title: 'Task Lifecycle Engine', desc: 'Tasks flow through Todo → In Progress → Review → Completed. Priority levels, due dates, and assignees keep workflows organized and accountable.', status: 'amber' },
  { id: '04', title: 'Kanban Board System', desc: 'Drag-and-drop Kanban powered by SortableJS. Column-based visual workflow with real-time status updates and seamless task reordering.', status: 'cyan' },
  { id: '05', title: 'Team Collaboration Hub', desc: 'Project discussions, threaded comments, and a live activity feed keep teams synchronized. Notification system ensures nothing is missed.', status: 'rose' },
  { id: '06', title: 'Developer Workspace', desc: 'Markdown notes with live preview, code snippets with syntax highlighting, and one-click copy. A personal documentation space within the platform.', status: 'emerald' }
];

export function SystemWorkflow() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">System Workflow</span>
        <h2 className="type-title text-text-primary">6-Feature Platform Architecture</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {events.map((event) => (
          <div key={event.id} className="glass-ambient p-6 rounded-xl flex gap-6 reality-bend hover:glass-structural group transition-all duration-300">
            <div className="flex-shrink-0 pt-1">
              <div 
                className={`w-8 h-8 rounded-full border flex items-center justify-center reality-bend-content`}
                style={{ 
                  borderColor: `var(--energy-${event.status})`,
                  color: `var(--energy-${event.status})` 
                }}
              >
                <span className="type-system text-[10px]">{event.id}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 reality-bend-content">
              <h3 className="type-heading text-text-primary group-hover:text-white transition-colors">{event.title}</h3>
              <p className="type-body text-text-secondary">{event.desc}</p>
              <div className="mt-2">
                <span className="type-system text-[10px] uppercase tracking-wider" style={{ color: `var(--energy-${event.status})` }}>
                  System Module // {event.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
