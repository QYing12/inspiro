// Landing / Enter page — the marketing surface of Inspiro.
// Structure:
//   1. Sticky slim nav (wordmark + Enter CTA)
//   2. Hero with editorial H1, subcopy, primary CTA
//   3. Floating card cluster to hint at the product
//   4. Demo video ("See Inspiro in action")
//   5. Three-step pipeline (Capture → Route → Act)
//   6. Manifesto strip
//   7. Footer

import { useState } from "react";
import { Link } from "react-router-dom";
import StarGlyph from "../components/StarGlyph.jsx";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-premium text-paper relative overflow-hidden">
      <div className="noise absolute inset-0" aria-hidden="true" />

      {/* ── nav ─────────────────────────────────────────────────── */}
      <header className="relative z-10">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <StarGlyph variant="gradient" size={22} />
            <span className="font-display text-[17px] tracking-tight">Inspiro</span>
          </Link>
          <nav className="flex items-center gap-6 text-[13px] text-muted">
            <a href="#demo" className="hidden md:inline hover:text-paper transition-colors">Demo</a>
            <a href="#how" className="hidden md:inline hover:text-paper transition-colors">How it works</a>
            <a href="#manifesto" className="hidden md:inline hover:text-paper transition-colors">Manifesto</a>
            <Link
              to="/home"
              className="h-9 px-4 rounded-sm bg-accent text-ink font-mono text-[11px] tracking-meta uppercase hover:bg-accent-deep hover:text-paper transition-colors flex items-center gap-2"
            >
              Enter Inspiro
              <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </nav>
        </div>
      </header>

      {/* ── hero ───────────────────────────────────────────────── */}
      <section className="relative z-10 pt-10 md:pt-24 pb-16 md:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-border text-[11px] font-mono tracking-meta uppercase text-muted mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Inspiro · From Scrap to Success
            </div>

            <h1 className="font-display text-display-xl leading-[0.95] tracking-tight">
              <span className="text-paper">The space between</span>
              <br />
              <span className="text-paper/75 italic">a thought</span>
              <span className="text-paper"> and </span>
              <span className="bg-gradient-to-r from-accent via-accent to-lilac bg-clip-text text-transparent">
                the work.
              </span>
            </h1>

            <p className="mt-6 text-[16px] md:text-[17px] text-muted leading-relaxed max-w-xl">
              Inspiro catches everything you almost forgot — quotes, screenshots, voice
              notes, links — and quietly routes each one toward the project it belongs to.
              Scattered thoughts become the next thing you do.
            </p>

            <div className="mt-8 flex items-center gap-3 flex-wrap">
              <Link
                to="/home"
                className="h-12 px-5 rounded-sm bg-accent text-ink font-mono text-[11px] tracking-meta uppercase hover:bg-accent-deep hover:text-paper transition-colors flex items-center gap-2"
              >
                Enter Inspiro
                <StarGlyph variant="ink" size={14} />
              </Link>
              <a
                href="#how"
                className="h-12 px-5 rounded-sm border border-border text-paper font-mono text-[11px] tracking-meta uppercase hover:border-border-strong transition-colors flex items-center gap-2"
              >
                See the pipeline
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 flex-wrap text-[11px] font-mono tracking-meta uppercase text-dim">
              <span>Text · Image · Link · Voice</span>
              <span>·</span>
              <span>Wechat / IG / YT / Photos</span>
              <span>·</span>
              <span>Web + Mobile</span>
            </div>
          </div>

          {/* floating card cluster */}
          <FloatingCluster />
        </div>
      </section>

      {/* ── demo video ─────────────────────────────────────────── */}
      <section id="demo" className="relative z-10 py-20 border-t border-border">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-xl mb-10">
            <div className="meta mb-3">Demo</div>
            <h2 className="font-display text-display-md text-paper">
              See Inspiro in action.
            </h2>
            <p className="mt-3 text-[15px] text-muted leading-relaxed">
              A short walkthrough of every capture mode, the routing flow, and
              the insights → tasks pipeline.
            </p>
          </div>

          <DemoVideo />
        </div>
      </section>

      {/* ── pipeline ────────────────────────────────────────────── */}
      <section id="how" className="relative z-10 py-20 border-t border-border">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-xl mb-14">
            <div className="meta mb-3">How it works</div>
            <h2 className="font-display text-display-md text-paper">
              Three small moves between chaos and calm.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <Step
              n="01"
              title="Capture"
              body="Drop anything — a phrase, a screenshot, a link, a voice note. No tagging, no filing."
              tint="accent"
            />
            <Step
              n="02"
              title="Route"
              body="Inspiro reads the signal and points the capture at the project it belongs to."
              tint="lilac"
            />
            <Step
              n="03"
              title="Act"
              body="Flip the card. Pick the insight that matters. It becomes a task you can actually do."
              tint="coral"
            />
          </div>
        </div>
      </section>

      {/* ── manifesto ──────────────────────────────────────────── */}
      <section id="manifesto" className="relative z-10 py-24 border-t border-border">
        <div className="mx-auto max-w-[900px] px-5 md:px-8 text-center">
          <div className="meta mb-4">Manifesto</div>
          <p className="font-display text-display-md text-paper leading-[1.15]">
            Inspiration isn't rare. It's{" "}
            <span className="italic text-paper/80">uncollected</span>.
            <br className="hidden md:block" />
            Inspiro is the place it finally lands — then moves.
          </p>
        </div>
      </section>

      {/* ── footer ─────────────────────────────────────────────── */}
      <footer className="relative z-10 py-10 border-t border-border">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2.5">
            <StarGlyph variant="ink" size={18} />
            <span className="text-[13px] text-muted">Inspiro · 2026</span>
          </div>
          <Link
            to="/home"
            className="font-mono text-[11px] tracking-meta uppercase text-muted hover:text-paper transition-colors"
          >
            Enter →
          </Link>
        </div>
      </footer>
    </div>
  );
}

/* ── hero card cluster ─────────────────────────────────────────── */

function FloatingCluster() {
  return (
    <div className="relative h-[420px] md:h-[480px] lg:h-[520px]">
      {/* halo */}
      <div className="absolute inset-0 rounded-[40%] blur-3xl bg-accent/10 scale-90" aria-hidden="true" />

      <HeroCard
        className="absolute left-0 top-6 w-[62%] float-a shadow-lift"
        tone="dark"
        source="Wechat"
        date="04/14"
        title="Lyrics from Romeo et Juliette"
        body="Love? Hate? Which one lasts longer?"
        tint="#FB8C6B"
      />
      <HeroCard
        className="absolute right-0 top-0 w-[55%] float-b shadow-lift"
        tone="light"
        source="Instagram"
        date="04/14"
        title="Theatre Theories"
        body="Audience emotion layering across acts"
        tint="#5EEAD4"
      />
      <HeroCard
        className="absolute left-10 bottom-0 w-[58%] float-c shadow-lift"
        tone="light"
        source="Text"
        date="03/22"
        title="opening line idea"
        body="Inspiration is the tax you pay for not writing things down."
        tint="#B5A8FF"
        italic
      />
    </div>
  );
}

function HeroCard({ className = "", tone = "dark", source, date, title, body, tint, italic }) {
  const light = tone === "light";
  const bg = light
    ? "linear-gradient(150deg, #FAFAF8 0%, #EDECE6 100%)"
    : "linear-gradient(160deg, #2a2620 0%, #4a3e33 40%, #1c1814 100%)";
  const ink = light ? "text-ink" : "text-paper";
  const muted = light ? "text-ink/55" : "text-paper/60";
  return (
    <div
      className={`rounded-lg p-4 border ${light ? "border-white/40" : "border-white/10"} ${className}`}
      style={{ background: bg }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9.5px] font-mono tracking-meta uppercase rounded-xs border ${
            light ? "bg-ink/[0.06] text-ink/70 border-ink/10" : "bg-white/[0.06] text-paper/80 border-white/15"
          }`}
        >
          <span className="w-1 h-1 rounded-full" style={{ background: tint }} />
          {source}
        </span>
        <span className={`font-mono text-[10px] tracking-meta uppercase ${muted}`}>{date}</span>
      </div>
      <h4 className={`font-display text-[15px] leading-tight ${ink}`}>{title}</h4>
      <p className={`mt-2 text-[12.5px] leading-snug ${muted} ${italic ? "italic" : ""}`}>
        {body}
      </p>
    </div>
  );
}

/* ── demo video ───────────────────────────────────────────────── */

// Native <video> player for the Landing demo. Click-to-play with standard
// browser controls. Falls back to a "Demo coming soon" placeholder when the
// asset isn't on disk yet (onError fires once all <source> tags fail), so
// the Landing page stays presentable even before the video is recorded.
//
// Drop the recording at public/demo/inspiro-demo.mp4 and it lights up.
// An optional public/demo/demo-poster.jpg becomes the frame shown before
// play; without it the browser just renders a dark box.
function DemoVideo() {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className="max-w-[1080px] mx-auto rounded-lg border border-dashed border-border bg-surface/40 aspect-video flex items-center justify-center p-8 text-center">
        <div className="max-w-md">
          <div className="meta mb-3">Demo · coming soon</div>
          <p className="text-[14px] text-muted leading-relaxed">
            Drop your finished recording at{" "}
            <code className="font-mono text-[12.5px] text-paper bg-white/[0.06] px-1.5 py-0.5 rounded-xs">
              public/demo/inspiro-demo.mp4
            </code>{" "}
            and refresh. See{" "}
            <code className="font-mono text-[12.5px] text-paper">public/demo/README.md</code>{" "}
            for format tips.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1080px] mx-auto rounded-lg overflow-hidden border border-border bg-black shadow-lift">
      <video
        className="block w-full aspect-[1108/720] object-contain bg-black"
        controls
        preload="metadata"
        playsInline
        poster="/demo/demo-poster.jpg"
        onError={() => setMissing(true)}
      >
        <source src="/demo/inspiro-demo.mp4" type="video/mp4" />
        <source src="/demo/inspiro-demo.webm" type="video/webm" />
        Your browser doesn&rsquo;t support embedded video.
      </video>
    </div>
  );
}

/* ── pipeline step ─────────────────────────────────────────────── */

function Step({ n, title, body, tint }) {
  const tintClass = {
    accent: "border-accent/30 bg-accent/[0.04] text-accent",
    lilac: "border-lilac/30 bg-lilac/[0.04] text-lilac",
    coral: "border-coral/30 bg-coral/[0.04] text-coral",
  }[tint];
  return (
    <div className="rounded-md border border-border bg-surface/40 p-6 md:p-7 relative overflow-hidden">
      <div
        className={`inline-flex items-center justify-center w-9 h-9 rounded-xs border font-mono text-[11px] tracking-meta uppercase mb-6 ${tintClass}`}
      >
        {n}
      </div>
      <h3 className="font-display text-2xl text-paper leading-tight">{title}</h3>
      <p className="mt-3 text-[14px] text-muted leading-relaxed">{body}</p>
    </div>
  );
}
