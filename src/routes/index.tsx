import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Heart, LifeBuoy, LockKeyhole, Wind } from "lucide-react";
import { MindBridgeLayout } from "@/components/mindbridge/layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MindBridge — a gentle space to check in" },
      {
        name: "description",
        content: "A calm, private-first space to pause, notice how you feel, and reflect at your own pace.",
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
  component: HomePage,
});

function HomePage() {
  return (
    <MindBridgeLayout active="home">
      <section className="welcome-section" aria-labelledby="welcome-title">
        <div className="eyebrow"><span /> A LITTLE SPACE FOR YOU</div>
        <h1 id="welcome-title">You don’t have to carry it all at once.</h1>
        <p>
          Take a breath, notice what’s going on, and meet yourself where you are.
          No pressure to have the perfect words.
        </p>
        <Link className="primary-action" to="/check-in">
          Start a gentle check-in <ArrowRight size={17} />
        </Link>
        <div className="welcome-detail"><LockKeyhole size={15} /> A private-first space, just for reflection</div>
      </section>

      <section className="home-option-grid" aria-label="Choose a MindBridge space">
        <Link className="home-option-card glass-panel" to="/check-in">
          <span className="home-option-icon"><Heart size={20} /></span>
          <span className="card-kicker">NOTICE HOW YOU FEEL</span>
          <strong>Daily check-in</strong>
          <span className="home-option-copy">Save a mood, optional sleep, and anything that shaped today.</span>
          <span className="home-option-link">Open check-in <ArrowRight size={15} /></span>
        </Link>
        <Link className="home-option-card glass-panel" to="/pause">
          <span className="home-option-icon home-option-icon-lilac"><Wind size={20} /></span>
          <span className="card-kicker">MAKE A LITTLE ROOM</span>
          <strong>Small pause</strong>
          <span className="home-option-copy">Find a quiet moment with a few gentle prompts.</span>
          <span className="home-option-link">Take a pause <ArrowRight size={15} /></span>
        </Link>
        <Link className="home-option-card glass-panel" to="/support">
          <span className="home-option-icon home-option-icon-warm"><LifeBuoy size={20} /></span>
          <span className="card-kicker">WHEN YOU NEED SOMEONE</span>
          <strong>Get support</strong>
          <span className="home-option-copy">See trusted next steps and support contacts in India.</span>
          <span className="home-option-link">Find support <ArrowRight size={15} /></span>
        </Link>
      </section>

      <section className="home-privacy-note glass-inset">
        <Brain size={18} />
        <p>Your check-ins stay in this browser unless you choose to move them into an account later.</p>
        <Link to="/check-in">Your check-ins <ArrowRight size={14} /></Link>
      </section>
    </MindBridgeLayout>
  );
}
