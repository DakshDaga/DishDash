import { Eye, EyeOff, Layers3, RadioTower } from "lucide-react";

const statConfig = [
  { key: "total", label: "Total dishes", icon: Layers3, tone: "text-cream" },
  { key: "published", label: "Published", icon: Eye, tone: "text-emerald-200" },
  { key: "unpublished", label: "Hidden", icon: EyeOff, tone: "text-amber-200" }
];

export default function DashboardStats({ summary, socketConnected }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {statConfig.map(({ key, label, icon: Icon, tone }) => (
        <article key={key} className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm text-stone-400">{label}</p>
            <Icon className={`h-5 w-5 ${tone}`} aria-hidden="true" />
          </div>
          <p className="mt-4 text-3xl font-black text-cream">{summary[key]}</p>
        </article>
      ))}
  
    </section>
  );
}

