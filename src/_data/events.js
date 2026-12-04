// Splits shows.json into upcoming (today or later) and past, by Montreal date.
// Runs at build time; the deploy workflow rebuilds daily so shows move on their own.
const { tickets, shows } = require("./shows.json");

module.exports = () => {
  // "en-CA" formats as YYYY-MM-DD, matching the dates in shows.json.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Montreal",
  }).format(new Date());

  const upcoming = shows
    .filter((s) => s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = shows
    .filter((s) => s.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));

  return { upcoming, past, tickets };
};
