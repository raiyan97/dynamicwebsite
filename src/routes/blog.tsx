import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Search, ArrowRight, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — M.R Digital Solutions" },
      { name: "description", content: "Insights on design, engineering, AI, and growth." },
    ],
  }),
  component: Blog,
});

const palette = [
  "from-blue-500/30 to-purple-500/30",
  "from-cyan-500/30 to-blue-500/30",
  "from-emerald-500/30 to-teal-500/30",
  "from-purple-500/30 to-pink-500/30",
  "from-amber-500/30 to-rose-500/30",
  "from-fuchsia-500/30 to-violet-500/30",
];

const fallback = [
  { id: "f1", title: "Cinematic UI: Designing for delight", excerpt: "", content: "", image_url: null, tags: ["Design"], created_at: "2026-05-01" },
  { id: "f2", title: "Shipping AI agents in production", excerpt: "", content: "", image_url: null, tags: ["AI"], created_at: "2026-04-22" },
  { id: "f3", title: "The new SEO playbook in 2026", excerpt: "", content: "", image_url: null, tags: ["Growth"], created_at: "2026-04-14" },
];

type Post = { id: string; title: string; excerpt: string | null; content: string | null; image_url: string | null; tags: string[] | null; created_at: string };

function readingTime(content: string | null) {
  const words = (content || "").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
}

function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  useEffect(() => {
    let mounted = true;
    supabase.from("blogs").select("*").eq("published", true).order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!mounted) return;
        setPosts((data as Post[]) ?? []);
        setLoaded(true);
      });
    return () => { mounted = false; };
  }, []);

  const list = loaded && posts.length > 0 ? posts : (fallback as unknown as Post[]);
  const cats = ["All", ...Array.from(new Set(list.flatMap((p) => p.tags || [])))];
  const filtered = list.filter(
    (p) =>
      (cat === "All" || (p.tags || []).includes(cat)) &&
      p.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <PageShell>
      <PageHeader
        eyebrow="Journal"
        title="Ideas worth reading"
        description="Field notes from the studio — on design, engineering, AI, and growth."
      />

      <section className="px-6 pb-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full glass border border-border/60 bg-transparent py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                  cat === c ? "bg-gradient-primary text-white shadow-glow" : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <article
              key={p.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl glass glow-border transition-all hover:-translate-y-1"
              data-cursor="hover"
            >
              <div className={`relative aspect-[16/10] overflow-hidden ${p.image_url ? "" : `bg-gradient-to-br ${palette[i % palette.length]}`}`}>
                {p.image_url && <img src={p.image_url} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />}
                <div className="absolute inset-0 grid-bg opacity-30" />
                {(p.tags?.[0]) && (
                  <div className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] uppercase tracking-wider text-white backdrop-blur">
                    {p.tags[0]}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold leading-snug">{p.title}</h3>
                {p.excerpt && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>}
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{new Date(p.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {readingTime(p.content)}</span>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
