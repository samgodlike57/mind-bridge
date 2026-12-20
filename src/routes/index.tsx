import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Brain,
  BedDouble,
  Check,
  ChevronRight,
  CircleHelp,
  Heart,
  LifeBuoy,
  LockKeyhole,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
  Wind,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  clearMindBridgeData,
  readGuestData,
  saveGuestCheckIn,
  type GuestCheckIn,
} from "@/lib/guest-data";

const moods = [
  { value: 1, label: "Very low", face: "😔" },
  { value: 2, label: "Low", face: "😟" },
  { value: 3, label: "Okay", face: "😐" },
  { value: 4, label: "Good", face: "🙂" },
  { value: 5, label: "Very good", face: "😊" },
] as const;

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
  const [selectedMood, setSelectedMood] = useState<GuestCheckIn["mood"] | null>(null);
  const [sleepHours, setSleepHours] = useState("");
  const [notes, setNotes] = useState("");
  const [entries, setEntries] = useState<GuestCheckIn[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isWipeOpen, setIsWipeOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setEntries(readGuestData(window.localStorage).checkIns);
    setIsReady(true);
  }, []);

  const recentEntries = useMemo(() => entries.slice(0, 7).reverse(), [entries]);
  const averageMood = useMemo(() => {
    if (entries.length === 0) return null;
    const recent = entries.slice(0, 7);
    return recent.reduce((total, entry) => total + entry.mood, 0) / recent.length;
  }, [entries]);

  function handleSaveCheckIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedMood === null || !isReady) return;

    const parsedSleep = sleepHours.trim() === "" ? null : Number(sleepHours);
    if (parsedSleep !== null && (!Number.isFinite(parsedSleep) || parsedSleep < 0 || parsedSleep > 24)) {
      setStatusMessage("Enter sleep between 0 and 24 hours, or leave it blank.");
      return;
    }

    const entry: GuestCheckIn = {
      id: crypto.randomUUID(),
      mood: selectedMood,
      sleepHours: parsedSleep,
      note: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const saved = saveGuestCheckIn(window.localStorage, entry);
      setEntries(saved.checkIns);
      setSelectedMood(null);
      setSleepHours("");
      setNotes("");
      setStatusMessage("Your check-in is saved in this browser.");
    } catch {
      setStatusMessage("This browser couldn’t save your check-in. Check your storage settings and try again.");
    }
  }

  function handlePanicWipe() {
    clearMindBridgeData(window.localStorage);
    setEntries([]);
    setSelectedMood(null);
    setSleepHours("");
    setNotes("");
    setStatusMessage("MindBridge browser data has been cleared.");
    setIsWipeOpen(false);
  }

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

                <form className="checkin-form" onSubmit={handleSaveCheckIn}>
                  <div className="mood-options" role="group" aria-label="Choose a mood from one to five">
                    {moods.map((mood) => (
                      <button
                        className={`mood-option${selectedMood === mood.value ? " selected" : ""}`}
                        key={mood.value}
                        type="button"
                        aria-pressed={selectedMood === mood.value}
                        onClick={() => {
                          setSelectedMood(mood.value);
                          setStatusMessage("");
                        }}
                      >
                        <span className="mood-face" aria-hidden="true">{mood.face}</span>
                        <span>{mood.label}</span>
                        <span className="mood-score">{mood.value} / 5</span>
                      </button>
                    ))}
                  </div>

                  <div className="checkin-fields">
                    <label className="checkin-field" htmlFor="sleep-hours">
                      <span className="field-label"><BedDouble size={15} /> Sleep last night <span>optional</span></span>
                      <span className="input-with-suffix">
                        <input
                          id="sleep-hours"
                          type="number"
                          min="0"
                          max="24"
                          step="0.5"
                          inputMode="decimal"
                          placeholder="—"
                          value={sleepHours}
                          onChange={(event) => setSleepHours(event.target.value)}
                        />
                        <span>hours</span>
                      </span>
                    </label>
                    <label className="checkin-field" htmlFor="checkin-notes">
                      <span className="field-label">Anything that shaped today? <span>optional</span></span>
                      <Textarea
                        id="checkin-notes"
                        className="checkin-notes"
                        maxLength={600}
                        placeholder="A moment, a feeling, or something on your mind…"
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                      />
                    </label>
                  </div>

                  <div className="checkin-submit-row">
                    <Button type="submit" disabled={!isReady || selectedMood === null}>
                      <Check size={16} /> Save this check-in
                    </Button>
                    <span className="checkin-feedback" aria-live="polite">
                      {!isReady ? "Opening your browser-only space…" : statusMessage || "You can skip anything optional."}
                    </span>
                  </div>
                </form>
              </section>

              <section className="history-card glass-panel" aria-labelledby="history-title">
                <div className="history-heading">
                  <div>
                    <div className="card-kicker">YOUR RECENT NOTES</div>
                    <h2 id="history-title">A little more context, over time.</h2>
                  </div>
                  <span className="local-only-badge"><LockKeyhole size={13} /> Browser only</span>
                </div>

                {entries.length === 0 ? (
                  <div className="history-empty">
                    <div className="history-empty-icon"><Heart size={19} /></div>
                    <p>Your check-ins will appear here after you save one.</p>
                  </div>
                ) : (
                  <>
                    <div className="trend-summary">
                      <div><span>Check-ins saved</span><strong>{entries.length}</strong></div>
                      <div><span>Recent mood average</span><strong>{averageMood?.toFixed(1)} <small>/ 5</small></strong></div>
                    </div>
                    <div className="mood-trend" role="img" aria-label="Mood scores for your seven most recent check-ins">
                      {recentEntries.map((entry) => {
                        const mood = moods.find((item) => item.value === entry.mood);
                        return (
                          <div className="trend-day" key={entry.id} title={`${mood?.label ?? "Mood"}: ${entry.mood} out of 5`}>
                            <span className="trend-score">{entry.mood}</span>
                            <div className="trend-track"><span className="trend-bar" style={{ height: `${entry.mood * 20}%` }} /></div>
                            <span className="trend-date">{new Date(entry.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="entry-list" aria-label="Saved check-ins">
                      {entries.map((entry) => {
                        const mood = moods.find((item) => item.value === entry.mood);
                        return (
                          <article className="entry-row" key={entry.id}>
                            <div className="entry-mood-face" aria-hidden="true">{mood?.face ?? "•"}</div>
                            <div className="entry-copy">
                              <div className="entry-title-row">
                                <strong>{mood?.label ?? "Check-in"}</strong>
                                <time dateTime={entry.createdAt}>{new Date(entry.createdAt).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</time>
                              </div>
                              <div className="entry-details">
                                {entry.sleepHours !== null && <span><BedDouble size={13} /> {entry.sleepHours}h sleep</span>}
                                {entry.note && <p>{entry.note}</p>}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </>
                )}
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
                <div className="privacy-copy">
                  <LockKeyhole size={16} />
                  <span>Saved only in this browser—not synced. Anyone with access to this browser may be able to see it.</span>
                </div>
                <AlertDialog open={isWipeOpen} onOpenChange={setIsWipeOpen}>
                  <AlertDialogTrigger asChild>
                    <Button className="wipe-trigger" variant="outline" type="button">
                      <Trash2 size={15} /> Panic Wipe
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="wipe-dialog">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Clear MindBridge data from this browser?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This permanently removes MindBridge check-ins and other guest data saved in this browser. It does not delete any account data.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep my data</AlertDialogCancel>
                      <AlertDialogAction className="wipe-confirm" onClick={handlePanicWipe}>Clear browser data</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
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