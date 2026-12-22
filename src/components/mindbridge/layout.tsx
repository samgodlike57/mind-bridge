import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Brain,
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
import { useEffect, useState, type ReactNode } from "react";

type MindBridgePage = "home" | "check-in" | "pause" | "support";

const navigation = [
  { id: "home", to: "/", label: "Home", icon: Brain },
  { id: "check-in", to: "/check-in", label: "Daily check-in", icon: Heart },
  { id: "pause", to: "/pause", label: "Small pause", icon: Wind },
  { id: "support", to: "/support", label: "Get support", icon: LifeBuoy },
] as const;

interface MindBridgeLayoutProps {
  active: MindBridgePage;
  children: ReactNode;
}

export function MindBridgeLayout({ active, children }: MindBridgeLayoutProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let savedTheme = false;
    try {
      savedTheme = window.localStorage.getItem("mindbridge:theme:v1") === "dark";
    } catch {
      savedTheme = false;
    }
    setIsDark(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme);

    const resetTheme = () => {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    };
    window.addEventListener("mindbridge:theme-reset", resetTheme);
    return () => window.removeEventListener("mindbridge:theme-reset", resetTheme);
  }, []);

  function toggleTheme() {
    setIsDark((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      try {
        window.localStorage.setItem("mindbridge:theme:v1", next ? "dark" : "light");
      } catch {
        // The current page can still use the chosen theme when storage is unavailable.
      }
      return next;
    });
  }

  return (
    <div className={`mindbridge-shell${isDark ? " dark" : ""}`}>
      <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-two" aria-hidden="true" />

      <div className="mindbridge-layout">
        <aside className="mindbridge-sidebar glass-panel">
          <Link className="brand-wordmark" to="/" aria-label="MindBridge home">
            mindbridge<span className="brand-period">.</span>
          </Link>
          <p className="sidebar-caption">A softer place to land</p>

          <div className="sidebar-section-label">YOUR SPACE</div>
          <nav className="side-nav" aria-label="Main navigation">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  className={`side-nav-link${isActive ? " active" : ""}`}
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {isActive && <ChevronRight className="side-nav-chevron" size={15} />}
                </Link>
              );
            })}
          </nav>

          <div className="sidebar-note glass-inset">
            <div className="sidebar-note-icon"><LockKeyhole size={17} /></div>
            <p>Your thoughts are yours. There’s no right way to use this space.</p>
          </div>
          <div className="sidebar-bottom"><span className="preview-dot" /> Preview mode</div>
        </aside>

        <main className="mindbridge-main">
          <header className="topbar">
            <Link className="mobile-wordmark" to="/" aria-label="MindBridge home">
              mindbridge<span className="brand-period">.</span>
            </Link>
            <div className="preview-tag"><span className="preview-dot" /> Your calm corner</div>
            <div className="topbar-actions">
              <button
                className="theme-toggle glass-button"
                type="button"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={isDark}
                onClick={toggleTheme}
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <Link className="top-help-link" to="/support">
                <CircleHelp size={17} /><span>Need help?</span>
              </Link>
            </div>
          </header>

          <div className="page-content-shell">{children}</div>

          <section className="disclaimer glass-inset" aria-label="MindBridge is not medical care">
            <div className="disclaimer-mark"><ShieldCheck size={17} /></div>
            <p>
              MindBridge is for reflection and organizing thoughts. It doesn’t diagnose or replace
              care from a qualified professional.
            </p>
          </section>

          <footer className="page-footer">
            <span>MindBridge <span className="footer-separator">·</span> A gentle space to reflect</span>
            <Link to="/support">Support is always okay to ask for <ArrowRight size={13} /></Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
