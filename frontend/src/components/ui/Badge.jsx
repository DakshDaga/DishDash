const variants = {
  warm: "border-saffron/25 bg-saffron/10 text-saffron",
  green: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  muted: "border-white/10 bg-white/[0.06] text-stone-300",
  red: "border-red-400/25 bg-red-400/10 text-red-200"
};

export default function Badge({ children, variant = "muted", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
