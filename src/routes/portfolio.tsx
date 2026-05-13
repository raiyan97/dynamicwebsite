import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — M.R Digital Solutions" },
      { name: "description", content: "Selected work across web, mobile, AI, branding, and e-commerce." },
    ],
  }),
  component: Portfolio,
});

const fallbackProjects = [
  { id: "f1", title: "Aurora Store", category: "E-commerce", image_url: null, color: "from-blue-500/40 to-purple-500/40" },
  { id: "f2", title: "Velora Resorts", category: "Hotel", image_url: null, color: "from-purple-500/40 to-pink-500/40" },
  { id: "f3", title: "Nimbus AI", category: "AI", image_url: null, color: "from-cyan-500/40 to-blue-500/40" },
  { id: "f4", title: "Saffron & Smoke", category: "Restaurant", image_url: null, color: "from-orange-500/40 to-rose-500/40" },
  { id: "f5", title: "Lumen Academy", category: "Education", image_url: null, color: "from-emerald-500/40 to-teal-500/40" },
  { id: "f6", title: "Pulse Fitness", category: "Mobile", image_url: null, color: "from-fuchsia-500/40 to-violet-500/40" },
];

const palette = [
  "from-blue-500/40 to-purple-500/40",
  "from-purple-500/40 to-pink-500/40",
  "from-cyan-500/40 to-blue-500/40",
  "from-orange-500/40 to-rose-500/40",
  "from-emerald-500/40 to-teal-500/40",
  "from-fuchsia-500/40 to-violet-500/40",
];

type Project = { id: string; title: string; category: string | null; image_url: string | null; description?: string | null };

function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState<string>("All");

  useEffect(() => {
    let mounted = true;
    supabase.from("portfolio_projects").select("id,title,category,image_url,description").order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!mounted) return;
        setProjects((data as Project[]) ?? []);
        setLoaded(true);
      });
    return () => { mounted = false; };
  }, []);

  const list = loaded && projects.length > 0 ? projects : fallbackProjects as unknown as Project[];
  const categories = ["All", ...Array.from(new Set(list.map((p) => p.category).filter(Boolean) as string[]))];
  const filtered = list.filter((p) => active === "All" || p.category === active);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Portfolio"
        title="Work that defines our craft"
        description="A curated selection of projects shipped across industries — built with cinematic care."
      />

      <section className="px-6 pb-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                active === c
                  ? "bg-gradient-primary text-white shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative overflow-hidden rounded-3xl glass glow-border aspect-[4/5]"
                  data-cursor="hover"
                >
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${palette[i % palette.length]}`} />
                  )}
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 z-10">
                    {p.category && <div className="text-xs uppercase tracking-[0.2em] text-white/80">{p.category}</div>}
                    <div className="mt-1 font-display text-2xl font-semibold text-white">
                      {p.title}
                    </div>
                  </div>
                  <div className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white/10 backdrop-blur transition-transform duration-500 group-hover:rotate-45">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
