import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, LifeBuoy, Phone, ShieldCheck } from "lucide-react";
import { MindBridgeLayout } from "@/components/mindbridge/layout";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Get support — MindBridge" },
      { name: "description", content: "Find clear next steps and mental health support contacts in India." },
      { property: "og:title", content: "Get support — MindBridge" },
      { property: "og:description", content: "You do not have to figure things out alone. Find support options here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <MindBridgeLayout active="support">
      <section className="page-intro" aria-labelledby="support-page-title">
        <div className="eyebrow"><span /> HERE WHEN YOU NEED IT</div>
        <h1 id="support-page-title">You don’t have to figure it out alone.</h1>
        <p>Reaching out can be a small first step. Choose the kind of support that feels right for you.</p>
      </section>

      <section className="support-page-callout glass-panel" aria-labelledby="urgent-support-title">
        <div className="support-heading">
          <div className="support-icon"><LifeBuoy size={19} /></div>
          <span className="support-label">IF YOU NEED HELP RIGHT NOW</span>
        </div>
        <h2 id="urgent-support-title">Your safety comes first.</h2>
        <p>If you or someone nearby may be in immediate danger, contact your local emergency services or tell a trusted adult nearby now.</p>
        <div className="trusted-person-row">
          <div className="trusted-person-icon"><Heart size={16} /></div>
          <span>You deserve support, whether or not you have the perfect words.</span>
        </div>
      </section>

      <section className="support-contact-section" aria-labelledby="support-contacts-title">
        <div className="support-section-heading">
          <div className="card-kicker">TALK TO SOMEONE</div>
          <h2 id="support-contacts-title">Support contacts in India</h2>
          <p>These are independent support services. MindBridge does not contact them for you.</p>
        </div>
        <div className="support-contact-grid">
          <article className="support-contact-card glass-panel">
            <div className="support-contact-top"><span className="home-option-icon"><Phone size={18} /></span><span className="support-contact-kind">MENTAL HEALTH SUPPORT</span></div>
            <h3>Tele-MANAS</h3>
            <p>For mental health support by phone in India.</p>
            <a className="support-phone-link" href="tel:14416">Call 14416 <ArrowRight size={15} /></a>
          </article>
          <article className="support-contact-card glass-panel">
            <div className="support-contact-top"><span className="home-option-icon home-option-icon-warm"><Phone size={18} /></span><span className="support-contact-kind">EMOTIONAL SUPPORT</span></div>
            <h3>Vandrevala Foundation</h3>
            <p>Reach out for emotional support and guidance.</p>
            <a className="support-phone-link" href="tel:+919999666555">Call +91 9999 666 555 <ArrowRight size={15} /></a>
          </article>
        </div>
        <p className="support-contact-note"><ShieldCheck size={16} /> If a number doesn’t connect, try local emergency services or a trusted person nearby.</p>
      </section>

      <section className="support-next-step glass-inset">
        <Heart size={18} />
        <p>When you’re ready, you can return to your private check-in—nothing here is shared automatically.</p>
        <Link to="/check-in">Go to check-in <ArrowRight size={14} /></Link>
      </section>
    </MindBridgeLayout>
  );
}
