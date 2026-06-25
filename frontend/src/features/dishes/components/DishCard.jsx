import { useState } from "react";
import { ImageOff } from "lucide-react";
import Badge from "../../../components/ui/Badge";
import { formatUpdatedAt } from "../utils/formatDate";
import PublishToggleButton from "./PublishToggleButton";

export default function DishCard({ dish, pending, recentlyUpdated, onToggle }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] shadow-card transition duration-300 hover:-translate-y-1 hover:border-saffron/25 ${
        recentlyUpdated ? "dish-card-live" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
        {!imageFailed ? (
          <img
            src={dish.imageUrl}
            alt={dish.dishName}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-stone-900 text-stone-500">
            <ImageOff className="h-9 w-9" aria-hidden="true" />
            <span className="text-sm">Image unavailable</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge variant={dish.isPublished ? "green" : "warm"}>{dish.isPublished ? "Published" : "Hidden"}</Badge>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron">Dish #{dish.dishId}</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-cream">{dish.dishName}</h2>
          <p className="mt-2 text-sm text-stone-400">{formatUpdatedAt(dish.updatedAt)}</p>
        </div>

        <PublishToggleButton isPublished={dish.isPublished} pending={pending} onClick={() => onToggle(dish.dishId)} />
      </div>
    </article>
  );
}

