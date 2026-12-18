import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Brain,
  Check,
  ChevronRight,
  CircleHelp,
  Heart,
  LifeBuoy,
  LockKeyhole,
  Moon,
  ShieldCheck,
  Sun,
  Wind,
} from "lucide-react";
import { useState } from "react";

const moods = [
  { label: "Low", face: "😔" },
  { label: "Anxious", face: "😟" },
  { label: "Okay", face: "😐" },
  { label: "Good", face: "🙂" },
  { label: "Overwhelmed", face: "😮‍💨" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MindBridge — a gentle space to check in" },
      {
        name: "description",
        content:
          "A calm, private-first space to pause, notice how you feel, and reflect at your own pace.",
      },
      { property: "og:title", content: "MindBridge — a gentle space to check in" },
      {
        property: "og:description",
        content: "Take a breath, check in with yourself, and reflect at your own pace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`mindbridge-shell${isDark ? " dark" : ""}`}>
      <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-two" aria-hidden="true" />

      <div className="mindbridge-layout">
        <aside className="mindbridge-sidebar glass-panel">
          <a className="brand-wordmark" href="#home" aria-label="MindBridge home">
            mindbridge<span className="brand-period">.</span>
          </a>
          <p className="sidebar-caption">A softer place to land</p>

          <div className="sidebar-section-label">YOUR SPACE</div>
          <nav className="side-nav" aria-label="Main navigation">
            <a className="side-nav-link active" href="#home">
              <Brain size={18} strokeWidth={1.8} />
              <span>Home</span>
              <ChevronRight className="side-nav-chevron" size={15} />
            </a>
            <a className="side-nav-link" href="#check-in">
              <Heart size={18} strokeWidth={1.8} />
              <span>Daily check-in</span>
            </a>
            <a className="side-nav-link" href="#small-pause">
              <Wind size={18} strokeWidth={1.8} />
              <span>Small pause</span>
            </a>
            <a className="side-nav-link" href="#support">
              <LifeBuoy size={18} strokeWidth={1.8} />
              <span>Get support</span>
            </a>
          </nav>

          <div className="sidebar-note glass-inset">
            <div className="sidebar-note-icon">
              <LockKeyhole size={17} />
            </div>
            <p>Your thoughts are yours. There’s no right way to use this space.</p>
          </div>

          <div className="sidebar-bottom">
            <span className="preview-dot" />
            Preview mode
          </div>
        </aside>

        <main className="mindbridge-main" id="home">
          <header className="topbar">
            <div className="mobile-wordmark">
              mindbridge<span className="brand-period">.</span>
            </div>
            <div className="preview-tag">
              <span className="preview-dot" />
              Your calm corner
            </div>
            <div className="topbar-actions">
              <button
                className="theme-toggle glass-button"
                type="button"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={isDark}
                onClick={() => setIsDark((current) => !current)}
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <a className="top-help-link" href="#support">
                <CircleHelp size={17} />
                <span>Need help?</span>
              </a>
            </div>
          </header>

          <section className="welcome-section" aria-labelledby="welcome-title">
            <div className="eyebrow"><span /> A LITTLE SPACE FOR YOU</div>
            <h1 id="welcome-title">You don’t have to carry it all at once.</h1>
            <p>
              Take a breath, notice what’s going on, and meet yourself where you are.
              No pressure to have the perfect words.
            </p>
            <a className="primary-action" href="#check-in">
              Start a gentle check-in
              <ArrowRight size={17} />
            </a>
            <div className="welcome-detail">
              <ShieldCheck size={15} />
              A private-first space, just for reflection
            </div>
          </section>

          <div className="content-grid">
            <div className="main-column">
              <section className="checkin-card glass-panel" id="check-in" aria-labelledby="checkin-title">
                <div className="card-heading-row">
                  <div>
                    <div className="card-kicker">YOUR DAILY CHECK-IN</div>
                    <h2 id="checkin-title">How are you feeling right now?</h2>
                    <p className="card-subtitle">Pick whatever feels closest. You can change your mind.</p>
                  </div>
                  <div className="heading-art" aria-hidden="true"><Heart size={22} /></div>
                </div>

                <div className="mood-options" role="group" aria-label="Choose how you are feeling">
                  {moods.map((mood) => (
                    <button
                      className={`mood-option${selectedMood === mood.label ? " selected" : ""}`}
                      key={mood.label}
                      type="button"
                      aria-pressed={selectedMood === mood.label}
                      onClick={() => setSelectedMood(mood.label)}
                    >
                      <span className="mood-face" aria-hidden="true">{mood.face}</span>
                      <span>{mood.label}</span>
                    </button>
                  ))}
                </div>

                <div className={`checkin-feedback${selectedMood ? " visible" : ""}`} aria-live="polite">
                  {selectedMood ? (
                    <><Check size={15} /> Thanks for checking in. This choice is only held in this preview.</>
                  ) : (
                    <><LockKeyhole size={14} /> Your check-in isn’t saved in this preview.</>
                  )}
                </div>
              </section>

              <section className="reflection-card glass-panel" aria-labelledby="reflection-title">
                <div className="reflection-icon"><Wind size={21} /></div>
                <div className="reflection-copy">
                  <div className="card-kicker">A GENTLE QUESTION</div>
                  <h2 id="reflection-title">What’s one thing you wish someone understood about today?</h2>
                  <p>You can think about it quietly. You don’t have to share it with anyone.</p>
                </div>
                <ArrowDownRight className="reflection-arrow" size={20} aria-hidden="true" />
              </section>

              <section className="disclaimer glass-inset" aria-label="MindBridge is not medical care">
                <div className="disclaimer-mark"><ShieldCheck size={17} /></div>
                <p>
                  MindBridge is for reflection and organizing thoughts. It doesn’t diagnose or replace
                  care from a qualified professional.
                </p>
              </section>
            </div>

            <aside className="side-column" aria-label="Helpful resources">
              <section className="pause-card glass-panel" id="small-pause" aria-labelledby="pause-title">
                <div className="pause-art" aria-hidden="true">
                  <span className="pause-ring pause-ring-outer" />
                  <span className="pause-ring pause-ring-inner" />
                  <span className="pause-center"><Wind size={24} /></span>
                </div>
                <div className="card-kicker">A MOMENT TO RESET</div>
                <h2 id="pause-title">A small pause can be enough.</h2>
                <p>Unclench your jaw. Let your shoulders drop. Take one slow breath.</p>
                <div className="pause-caption"><span /> No rush. No perfect way.</div>
              </section>

              <section className="support-card glass-panel" id="support" aria-labelledby="support-title">
                <div className="support-heading">
                  <div className="support-icon"><LifeBuoy size={19} /></div>
                  <span className="support-label">HERE WHEN YOU NEED IT</span>
                </div>
                <h2 id="support-title">You don’t have to figure it out alone.</h2>
                <p>
                  If you may be in immediate danger, contact your local emergency services or tell a
                  trusted adult nearby now.
                </p>
                <div className="support-divider" />
                <div className="trusted-person-row">
                  <div className="trusted-person-icon"><Heart size={16} /></div>
                  <span>It’s okay to reach out to someone you trust.</span>
                </div>
              </section>

              <div className="privacy-card glass-inset">
                <LockKeyhole size={16} />
                <span>This preview doesn’t store your entries yet.</span>
              </div>
            </aside>
          </div>

          <footer className="page-footer">
            <span>MindBridge <span className="footer-separator">·</span> A gentle space to reflect</span>
            <a href="#support">Support is always okay to ask for <ArrowRight size={13} /></a>
          </footer>
        </main>
      </div>
    </div>
  );
}