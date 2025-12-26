export function formatUnixToDate(unixSeconds) {
  const date = new Date(unixSeconds * 1000); // seconds → ms

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).replace(/ /g, "-");
}