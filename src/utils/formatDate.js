export function formatPublishedDate(isoString) {
  if (!isoString || typeof isoString !== "string") {
    return "Date unavailable";
  }

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}