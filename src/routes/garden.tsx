import { createFileRoute, Link } from "@tanstack/react-router";
import { useGratitudeEntries } from "@/hooks/use-gratitude-entries";
import { Plant } from "@/components/Plant";
import { MOODS } from "@/components/MoodPicker";

export const Route = createFileRoute("/garden")({
  head: () => ({
    meta: [
      { title: "Garden — Bloom" },
      { name: "description", content: "Every gratitude entry, blooming in your private garden." },
    ],
  }),
  component: GardenPage,
});

function GardenPage() {
  const { entries } = useGratitudeEntries();

  return (
    <main className="mx-auto max-w-6xl px-4 pt-8 pb-24">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">Your garden</h1>
          <p className="mt-2 text-muted-foreground">
            {entries.length === 0
              ? "Empty meadow. Plant the first seed."
              : `${entries.length} plant${entries.length === 1 ? "" : "s"} so far.`}
          </p>
        </div>
        <Link
          to="/dashboard"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-soft hover:scale-105"
        >
          + Plant today
        </Link>
      </header>

      {entries.length === 0 ? (
        <div className="glass grid place-items-center rounded-3xl p-16 text-center shadow-soft">
          <Plant type="seed" size={120} />
          <p className="mt-6 max-w-sm text-muted-foreground">
            Once you write your first entry, it'll appear here as a tiny seed and grow as
            you keep coming back.
          </p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-meadow shadow-bloom">
          <div className="grid grid-cols-3 items-end gap-2 p-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {entries.map((e, i) => {
              const tint = MOODS.find((m) => m.id === e.mood)?.tint;
              return (
                <div
                  key={e.id}
                  className="group relative flex flex-col items-center"
                  title={`${e.date} · ${e.text}`}
                >
                  <Plant type={e.plant} size={84} delay={i * 0.02} tint={tint} />
                  <span className="mt-1 text-[10px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    {e.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
