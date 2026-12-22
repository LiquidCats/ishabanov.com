/** Formats `YYYY-MM` or `YYYY-MM-DD` the same way on server and client. */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: date.length > 7 ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(date));
}
