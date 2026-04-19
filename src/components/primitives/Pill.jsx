// Small utility pill for source / project tags. Variants switch palette.

export default function Pill({ children, tone = "muted", className = "" }) {
  const tones = {
    muted: "bg-white/[0.06] text-muted border-border",
    paper: "bg-white/[0.09] text-paper border-border-strong",
    accent: "bg-accent/[0.12] text-accent border-accent/30",
    coral: "bg-coral/[0.14] text-coral border-coral/30",
    amber: "bg-amber/[0.14] text-amber border-amber/30",
    lilac: "bg-lilac/[0.14] text-lilac border-lilac/30",
    ink: "bg-ink/80 text-paper border-white/10",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono tracking-meta uppercase rounded-xs border ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
