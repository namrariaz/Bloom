import { createFileRoute } from "@tanstack/react-router";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
} from "date-fns";
import { useState } from "react";
import { useGratitudeEntries } from "@/hooks/use-gratitude-entries";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — Bloom" },
      { name: "description", content: "See which days you've journaled." },
    ],
  }),
  component: CalendarPage,
});

function CalendarPage() {
  const { entries } = useGratitudeEntries();
  const [cursor, setCursor] = useState(new Date());

  const monthStart = startOfMonth(cursor);
  const monthEnd = endOfMonth(cursor);
  const days = eachDayOfInterval({
    start: startOfWeek(monthStart),
    end: endOfWeek(monthEnd),
  });

  const entryMap = new Map(entries.map((e) => [e.date, e]));

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8 pb-24">
      <div className="glass rounded-3xl p-6 shadow-soft md:p-8">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="font-display text-3xl">{format(cursor, "MMMM yyyy")}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:bg-card/80"
            >
              ←
            </button>
            <button
              onClick={() => setCursor(new Date())}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:bg-card/80"
            >
              Today
            </button>
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:bg-card/80"
            >
              →
            </button>
          </div>
        </header>

        <div className="grid grid-cols-7 gap-2 text-center text-xs uppercase text-muted-foreground">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-2">
          {days.map((d) => {
            const key = format(d, "yyyy-MM-dd");
            const entry = entryMap.get(key);
            const inMonth = isSameMonth(d, cursor);
            return (
              <div
                key={key}
                className={`aspect-square rounded-2xl border p-2 text-left text-sm transition-all ${
                  entry
                    ? "border-transparent bg-gradient-bloom text-foreground shadow-soft"
                    : "border-border bg-card/40"
                } ${!inMonth ? "opacity-30" : ""} ${
                  isToday(d) ? "ring-2 ring-primary" : ""
                }`}
                title={entry?.text}
              >
                <div className="font-medium">{format(d, "d")}</div>
                {entry && <div className="mt-1 text-base">🌸</div>}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
