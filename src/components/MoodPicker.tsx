import type { Mood } from "@/hooks/use-gratitude-entries";

export const MOODS: { id: Mood; label: string; emoji: string; tint: string }[] = [
  { id: "happy", label: "Happy", emoji: "😊", tint: "oklch(0.88 0.13 90)" },
  { id: "calm", label: "Calm", emoji: "🌿", tint: "oklch(0.82 0.1 200)" },
  { id: "excited", label: "Excited", emoji: "✨", tint: "oklch(0.85 0.15 25)" },
  { id: "sad", label: "Sad", emoji: "💧", tint: "oklch(0.75 0.08 250)" },
  { id: "motivated", label: "Motivated", emoji: "🔥", tint: "oklch(0.78 0.16 30)" },
];

interface Props {
  value: Mood;
  onChange: (m: Mood) => void;
}

export function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {MOODS.map((m) => {
        const active = value === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
              active
                ? "border-transparent bg-foreground text-background shadow-soft scale-105"
                : "border-border bg-card hover:border-primary/40"
            }`}
          >
            <span className="text-base">{m.emoji}</span>
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
