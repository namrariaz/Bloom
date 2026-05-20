import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useGratitudeEntries, type Mood } from "@/hooks/use-gratitude-entries";
import { MOODS, MoodPicker } from "@/components/MoodPicker";
import { Plant } from "@/components/Plant";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Today — Bloom" },
      { name: "description", content: "Write today's gratitude and grow your garden." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { addEntry, streak, todayEntry, entries } = useGratitudeEntries();
  const [text, setText] = useState("");
  const [mood, setMood] = useState<Mood>("happy");
  const [justSaved, setJustSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addEntry(text, mood);
    setText("");
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const moodTint = MOODS.find((m) => m.id === (todayEntry?.mood ?? mood))?.tint;

  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-24">
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        {/* Journal card */}
        <section className="glass rounded-3xl p-6 shadow-soft md:p-8">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-3xl">Today</h1>
            <span className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString(undefined, {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {todayEntry ? (
            <div className="mt-6 rounded-2xl bg-gradient-bloom/30 p-5">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">
                Already planted today
              </div>
              <p className="mt-2 font-display text-xl">{todayEntry.text}</p>
              <div className="mt-3 text-sm text-muted-foreground">
                Feeling {todayEntry.mood} · {todayEntry.plant}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm text-muted-foreground">
                  Today I am grateful for…
                </span>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  placeholder="…the way light comes through the kitchen window in the morning."
                  className="mt-2 w-full resize-none rounded-2xl border border-border bg-background/60 p-4 text-base outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <div>
                <span className="text-sm text-muted-foreground">How do you feel?</span>
                <div className="mt-2">
                  <MoodPicker value={mood} onChange={setMood} />
                </div>
              </div>

              <button
                type="submit"
                disabled={!text.trim()}
                className="rounded-full bg-foreground px-6 py-3 font-medium text-background shadow-soft transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                Plant today's seed
              </button>
            </form>
          )}

          <AnimatePresence>
            {justSaved && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-5 rounded-xl bg-primary/10 px-4 py-3 text-sm text-primary"
              >
                Planted. Come back tomorrow to keep the streak alive.
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Side rail */}
        <aside className="space-y-4">
          <div className="glass rounded-3xl p-6 shadow-soft">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Flame className="h-4 w-4 text-secondary-foreground" />
              Current streak
            </div>
            <div className="mt-2 font-display text-5xl">{streak}</div>
            <div className="mt-1 text-sm text-muted-foreground">
              {streak === 0 ? "Plant one to start" : streak === 1 ? "day" : "days"} in a row
            </div>
          </div>

          <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-soft">
            <div className="text-sm text-muted-foreground">Today's plant</div>
            <div className="mt-2 grid h-40 place-items-end">
              <Plant
                key={todayEntry?.id ?? "preview"}
                type={todayEntry?.plant ?? "seed"}
                size={140}
                tint={moodTint}
              />
            </div>
            <Link
              to="/garden"
              className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline"
            >
              See full garden ({entries.length}) →
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
