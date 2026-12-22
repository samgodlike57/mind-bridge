import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BedDouble, Check, Heart, LockKeyhole, Trash2 } from "lucide-react";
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
import { MindBridgeLayout } from "@/components/mindbridge/layout";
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

export const Route = createFileRoute("/check-in")({
  head: () => ({
    meta: [
      { title: "Daily check-in — MindBridge" },
      { name: "description", content: "Save a private mood check-in and notice how things change over time." },
      { property: "og:title", content: "Daily check-in — MindBridge" },
      { property: "og:description", content: "A private place to notice how you feel, at your own pace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckInPage,
});

function CheckInPage() {
  const [selectedMood, setSelectedMood] = useState<GuestCheckIn["mood"] | null>(null);
  const [sleepHours, setSleepHours] = useState("");
  const [notes, setNotes] = useState("");
  const [entries, setEntries] = useState<GuestCheckIn[]>([]);
  const [isReady, setIsReady] = useState(false);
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
    document.documentElement.classList.remove("dark");
    window.dispatchEvent(new Event("mindbridge:theme-reset"));
    setEntries([]);
    setSelectedMood(null);
    setSleepHours("");
    setNotes("");
    setStatusMessage("MindBridge browser data has been cleared.");
    setIsWipeOpen(false);
  }

  return (
    <MindBridgeLayout active="check-in">
      <section className="page-intro" aria-labelledby="checkin-page-title">
        <div className="eyebrow"><span /> YOUR DAILY CHECK-IN</div>
        <h1 id="checkin-page-title">How are you feeling right now?</h1>
        <p>Pick whatever feels closest. You can change your mind, and the optional parts can be skipped.</p>
      </section>

      <div className="checkin-page-grid">
        <section className="checkin-card glass-panel" aria-labelledby="checkin-form-title">
          <div className="card-heading-row">
            <div>
              <div className="card-kicker">A MOMENT TO NOTICE</div>
              <h2 id="checkin-form-title">Choose a mood from 1 to 5</h2>
              <p className="card-subtitle">There are no right or wrong answers.</p>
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

        <div className="checkin-history-column">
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

          <section className="privacy-card glass-inset">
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
          </section>
        </div>
      </div>
    </MindBridgeLayout>
  );
}
