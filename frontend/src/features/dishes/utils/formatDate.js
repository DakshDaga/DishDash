export function formatUpdatedAt(value) {
  if (!value) return "Not updated yet";

  const date = new Date(value);
  const diffInSeconds = Math.round((Date.now() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "Updated just now";
  if (diffInSeconds < 3600) return `Updated ${Math.floor(diffInSeconds / 60)} min ago`;

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

