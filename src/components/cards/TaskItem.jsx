// A single row in the Tasks checklist. Supports active / completed / locked
// visual states. Category dot color comes from the `categories` map in the
// store. Click anywhere on the row to toggle done (unless locked).

import { useStore } from "../../lib/store.js";
import Pill from "../primitives/Pill.jsx";

const CATEGORY_HEX = {
  Column: "#FB8C6B",
  Video: "#5EEAD4",
  "Watch & Play": "#F5C451",
  Research: "#B5A8FF",
  Review: "#FB8C6B",
};

const PROJECT_TONE = {
  musical: "accent",
  capstone: "lilac",
  "studio-chen": "coral",
};

export default function TaskItem({ task, showProject = false }) {
  const toggle = useStore((s) => s.toggleTaskDone);
  const project = useStore((s) => s.getProject(task.projectId));
  const done = task.status === "completed";
  const locked = task.locked && !done;

  const dot = CATEGORY_HEX[task.category] || "#A1A1AA";

  return (
    <div
      className={`group relative flex items-start gap-3 py-3.5 px-4 border-b border-border last:border-b-0 transition-colors ${
        locked ? "opacity-55" : "hover:bg-white/[0.02]"
      }`}
    >
      {/* checkbox */}
      <button
        type="button"
        disabled={locked}
        onClick={() => toggle(task.id)}
        className={`mt-0.5 w-[18px] h-[18px] flex-shrink-0 rounded-xs border flex items-center justify-center transition-colors ${
          done
            ? "bg-accent border-accent"
            : locked
            ? "border-dim bg-white/[0.02] cursor-not-allowed"
            : "border-muted hover:border-paper"
        }`}
        aria-label={done ? "Mark as active" : "Mark as done"}
      >
        {done && (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="#0F1012" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8.5 6.5 12 13 5" />
          </svg>
        )}
        {locked && (
          <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-dim">
            <rect x="4" y="7.5" width="8" height="5.5" rx="1" />
            <path d="M5.5 7.5V6a2.5 2.5 0 0 1 5 0v1.5" />
          </svg>
        )}
      </button>

      {/* body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: dot }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] tracking-meta uppercase text-muted">
            {task.category}
          </span>
          {showProject && project && (
            <>
              <span className="text-dim text-[10px]">·</span>
              <Pill tone={PROJECT_TONE[project.id] || "muted"} className="!px-1.5 !py-0">
                {project.name}
              </Pill>
            </>
          )}
        </div>

        <p
          className={`text-[14.5px] leading-snug ${
            done ? "text-dim line-through" : "text-paper"
          }`}
        >
          {task.title}
        </p>

        {locked && task.lockReason && (
          <p className="mt-1 text-[11px] text-dim italic">{task.lockReason}</p>
        )}
      </div>

      {/* date / source hint */}
      {task.sourceScrapId && (
        <span className="hidden md:flex items-center gap-1 text-[10px] font-mono tracking-meta uppercase text-dim flex-shrink-0">
          <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M8 1 9.6 5.4 14 6 10.5 9 11.5 13.5 8 11 4.5 13.5 5.5 9 2 6 6.4 5.4Z" />
          </svg>
          from capture
        </span>
      )}
    </div>
  );
}
