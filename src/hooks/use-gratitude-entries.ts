import { useCallback, useEffect, useState } from "react";

export type Mood = "happy" | "calm" | "excited" | "sad" | "motivated";

export type PlantType = "seed" | "sprout" | "flower" | "sunflower" | "tree" | "magical";

export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  text: string;
  mood: Mood;
  plant: PlantType;
}

const STORAGE_KEY = "bloom.entries.v1";

const todayKey = () => new Date().toISOString().slice(0, 10);

const daysBetween = (a: string, b: string) => {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(ms / 86_400_000);
};

/** Streak = consecutive days up to today (or yesterday) that have an entry. */
export function computeStreak(entries: Entry[]): number {
  if (!entries.length) return 0;
  const days = new Set(entries.map((e) => e.date));
  let streak = 0;
  const cursor = new Date();
  // allow today OR yesterday as the anchor so the streak doesn't reset mid-day
  if (!days.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(cursor.toISOString().slice(0, 10))) return 0;
  }
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Pick a plant based on streak length when the entry is created. */
export function plantForStreak(streak: number): PlantType {
  if (streak >= 100) return "magical";
  if (streak >= 30) return "tree";
  if (streak >= 14) return "sunflower";
  if (streak >= 7) return "flower";
  if (streak >= 3) return "sprout";
  return "seed";
}

export function useGratitudeEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load once on mount (SSR-safe)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries, loaded]);

  const addEntry = useCallback(
    (text: string, mood: Mood) => {
      const date = todayKey();
      // Compute streak as-if today is included
      const withToday = entries.some((e) => e.date === date)
        ? entries
        : [...entries, { id: "tmp", date, text: "", mood, plant: "seed" as PlantType }];
      const streak = computeStreak(withToday);
      const plant = plantForStreak(streak);
      const entry: Entry = {
        id: crypto.randomUUID(),
        date,
        text: text.trim(),
        mood,
        plant,
      };
      setEntries((prev) => {
        // one entry per day — replace if exists
        const filtered = prev.filter((e) => e.date !== date);
        return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
      });
      return entry;
    },
    [entries],
  );

  const streak = computeStreak(entries);
  const longestStreak = (() => {
    if (!entries.length) return 0;
    const days = [...new Set(entries.map((e) => e.date))].sort();
    let best = 1;
    let run = 1;
    for (let i = 1; i < days.length; i++) {
      if (daysBetween(days[i - 1], days[i]) === 1) {
        run += 1;
        best = Math.max(best, run);
      } else {
        run = 1;
      }
    }
    return best;
  })();

  const todayEntry = entries.find((e) => e.date === todayKey());

  return { entries, addEntry, streak, longestStreak, todayEntry, loaded };
}
