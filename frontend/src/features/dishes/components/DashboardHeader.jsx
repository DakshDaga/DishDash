import { Sparkles } from "lucide-react";
import LiveStatusBadge from "./LiveStatusBadge";

export default function DashboardHeader({ socketConnected }) {
  return (
    <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        
        <h1 className="mt-5 text-4xl font-black tracking-tight text-cream sm:text-6xl">DishDash</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-stone-300">
          Manage which dishes are live on the menu, spot hidden items quickly, and watch updates move across every
          connected dashboard in real time.
        </p>
      </div>
      <LiveStatusBadge connected={socketConnected} />
    </header>
  );
}

