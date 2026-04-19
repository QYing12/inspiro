// Horizontal project filter chips shared by Home + Tasks.
// Uses the global projectFilter from the store so switching on Home carries
// to Tasks (and vice versa) without a separate global filter UI.

import { useStore } from "../../lib/store.js";

const TONE_CLASS = {
  accent: "data-[active=true]:bg-accent/15 data-[active=true]:text-accent data-[active=true]:border-accent/40",
  lilac: "data-[active=true]:bg-lilac/15 data-[active=true]:text-lilac data-[active=true]:border-lilac/40",
  coral: "data-[active=true]:bg-coral/15 data-[active=true]:text-coral data-[active=true]:border-coral/40",
};

const TINT_HEX = {
  accent: "#5EEAD4",
  lilac: "#B5A8FF",
  coral: "#FB8C6B",
};

export default function ProjectFilter({ className = "" }) {
  const projects = useStore((s) => s.projects);
  const filter = useStore((s) => s.projectFilter);
  const setFilter = useStore((s) => s.setProjectFilter);

  const items = [{ id: "all", name: "All", tint: null }, ...projects];

  return (
    <div className={`flex items-center gap-2 overflow-x-auto no-scrollbar ${className}`}>
      {items.map((p) => {
        const active = filter === p.id;
        const toneClass = p.tint ? TONE_CLASS[p.tint] || "" : "";
        return (
          <button
            key={p.id}
            type="button"
            data-active={active}
            onClick={() => setFilter(p.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-3.5 h-9 rounded-sm border text-[13px] transition-colors ${
              active
                ? "text-paper border-border-strong bg-white/[0.06]"
                : "text-muted border-border hover:text-paper hover:border-border-strong"
            } ${toneClass}`}
          >
            {p.tint && (
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: TINT_HEX[p.tint] }}
                aria-hidden="true"
              />
            )}
            {p.name}
          </button>
        );
      })}
    </div>
  );
}
