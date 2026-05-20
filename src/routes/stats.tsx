import { createFileRoute } from "@tanstack/react-router";
import { useGratitudeEntries } from "@/hooks/use-gratitude-entries";
import { MOODS } from "@/components/MoodPicker";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Stats — Bloom" },
      { name: "description", content: "Your gratitude journey by the numbers." },
    ],
  }),
  component: StatsPage,
});

function StatsPage() {
  const { entries, streak, longestStreak } = useGratitudeEntries();

  const moodCounts = MOODS.map((m) => ({
    ...m,
    count: entries.filter((e) => e.mood === m.id).length,
  }));
  const topMood = [...moodCounts].sort((a, b) => b.count - a.count)[0];
  const unlocked = new Set(entries.map((e) => e.plant));

  const stats = [
    { label: "Total entries", value: entries.length },
    { label: "Current streak", value: streak },
    { label: "Longest streak", value: longestStreak },
    { label: "Plants unlocked", value: unlocked.size },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 pt-8 pb-24">
      <h1 className="font-display text-4xl md:text-5xl">Your journey</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-5 shadow-soft">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-2 font-display text-4xl">{s.value}</div>
          </div>
        ))}
      </div>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="glass rounded-3xl p-6 shadow-soft">
          <h2 className="font-display text-2xl">Mood mix</h2>
          {entries.length === 0 ? (
            <p className="mt-4 text-muted-foreground">No entries yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {moodCounts.map((m) => {
                const pct = entries.length ? (m.count / entries.length) * 100 : 0;
                return (
                  <div key={m.id}>
                    <div className="flex justify-between text-sm">
                      <span>
                        {m.emoji} {m.label}
                      </span>
                      <span className="text-muted-foreground">{m.count}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: m.tint }}
                      />
                    </div>
                  </div>
                );
              })}
              {topMood?.count > 0 && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Mostly feeling <strong>{topMood.label.toLowerCase()}</strong> lately.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="glass rounded-3xl p-6 shadow-soft">
          <h2 className="font-display text-2xl">Recent entries</h2>
          <ul className="mt-4 space-y-3">
            {entries
              .slice(-6)
              .reverse()
              .map((e) => (
                <li key={e.id} className="rounded-2xl bg-card/60 p-3 text-sm">
                  <div className="text-xs text-muted-foreground">{e.date}</div>
                  <div className="mt-1">{e.text}</div>
                </li>
              ))}
            {entries.length === 0 && (
              <li className="text-sm text-muted-foreground">Nothing yet.</li>
            )}
          </ul>
        </div>
      </section>
    </main>
  );
}
