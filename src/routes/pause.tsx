import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Heart, Wind } from "lucide-react";
import { useState } from "react";
import { MindBridgeLayout } from "@/components/mindbridge/layout";

export const Route = createFileRoute("/pause")({
  head: () => ({
    meta: [
      { title: "Small pause — MindBridge" },
      { name: "description", content: "A calm, no-pressure space for a small pause and gentle reflection." },
      { property: "og:title", content: "Small pause — MindBridge" },
      { property: "og:description", content: "Make a little room to notice what is here, at your own pace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PausePage,
});

function PausePage() {
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <MindBridgeLayout active="pause">
      <section className="page-intro" aria-labelledby="pause-page-title">
        <div className="eyebrow"><span /> A MOMENT TO RESET</div>
        <h1 id="pause-page-title">A small pause can be enough.</h1>
        <p>No perfect words or special routine needed. Just take this space at your own pace.</p>
      </section>

      <section className="pause-page-card glass-panel" aria-labelledby="pause-guide-title">
        <div className="pause-art" aria-hidden="true">
          <span className="pause-ring pause-ring-outer" />
          <span className="pause-ring pause-ring-inner" />
          <span className="pause-center"><Wind size={24} /></span>
        </div>
        <div className="card-kicker">A GENTLE THREE-STEP PAUSE</div>
        <h2 id="pause-guide-title">You can take what feels useful and leave the rest.</h2>

        <div className="pause-step-grid">
          <article className="pause-step glass-inset">
            <span>01</span><strong>Arrive</strong>
            <p>Notice where you are and let your shoulders rest if that feels comfortable.</p>
          </article>
          <article className="pause-step glass-inset">
            <span>02</span><strong>Notice</strong>
            <p>Let your breath be as it is. You don’t need to change or count it.</p>
          </article>
          <article className="pause-step glass-inset">
            <span>03</span><strong>Choose</strong>
            <p>Pick one small next step—or decide that pausing is enough for now.</p>
          </article>
        </div>

        <p className="pause-comfort-note"><Eye size={16} /> If focusing on your breath doesn’t feel comfortable, simply notice one thing you can see.</p>
        <button className="primary-action pause-prompt-button" type="button" onClick={() => setShowPrompt((value) => !value)}>
          {showPrompt ? "Close reflection prompt" : "Open a quiet reflection"} <ArrowRight size={16} />
        </button>
        {showPrompt && (
          <div className="pause-prompt glass-inset" role="status">
            <Heart size={18} />
            <p>What feels most present for you right now?</p>
          </div>
        )}
      </section>

      <div className="pause-page-links">
        <Link to="/check-in">Write a private check-in <ArrowRight size={15} /></Link>
        <Link to="/support">I need some support <ArrowRight size={15} /></Link>
      </div>
    </MindBridgeLayout>
  );
}
