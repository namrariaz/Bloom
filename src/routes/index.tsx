import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plant } from "@/components/Plant";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-24 md:pt-16">
      <section className="grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs text-muted-foreground shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            A small daily practice
          </span>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">
            Plant a seed of <em className="text-primary not-italic">gratitude</em>,
            grow a garden.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            One sentence a day. Watch each entry bloom into a plant — your private
            garden becomes a living record of consistency.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/dashboard"
              className="rounded-full bg-foreground px-6 py-3 font-medium text-background shadow-soft transition-transform hover:scale-105"
            >
              Start journaling
            </Link>
            <Link
              to="/garden"
              className="rounded-full border border-border bg-card px-6 py-3 font-medium transition-colors hover:bg-card/80"
            >
              Peek at the garden
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass relative aspect-square rounded-3xl p-6 shadow-bloom"
        >
          <div className="absolute inset-x-6 bottom-0 h-1/3 rounded-b-3xl bg-gradient-meadow" />
          <div className="relative grid h-full grid-cols-3 items-end gap-2">
            <Plant type="tree" size={140} delay={0.3} />
            <Plant type="sunflower" size={120} delay={0.5} />
            <Plant type="flower" size={110} delay={0.7} />
            <Plant type="sprout" size={70} delay={0.9} />
            <Plant type="flower" size={90} delay={1.0} tint="oklch(0.88 0.13 25)" />
            <Plant type="seed" size={60} delay={1.1} />
          </div>
        </motion.div>
      </section>

      <section className="mt-24 grid gap-4 md:grid-cols-3">
        {[
          { t: "Write", d: "One thing you're grateful for, plus how you feel." },
          { t: "Grow", d: "Every entry plants a seed that grows with your streak." },
          { t: "Bloom", d: "Hit 7, 30, 100 days — unlock new species and effects." },
        ].map((c, i) => (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 shadow-soft"
          >
            <div className="font-display text-2xl">{c.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
