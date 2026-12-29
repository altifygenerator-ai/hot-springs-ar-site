// Exact, source-verified duplicate occurrences and incorrect date aliases only. Keep administrative records intact.
const canonicalMotownNewYearsEveSlug =
  "new-years-eve-2027-celebration-with-the-best-of-motown-and-more-2026-12-31-0e3063";

export const publicEventRedirects = [
  { alias: "new-year-s-eve-2027-celebration-with-the-best-of-motown-and-more-at-vapors-live-2026-12-31-2e0ace", canonical: canonicalMotownNewYearsEveSlug },
  { alias: "new-years-eve-2027-celebration-with-the-best-of-motown-and-more-at-vapors-live-2026-12-31-5b837d", canonical: canonicalMotownNewYearsEveSlug },
  { alias: "official-jeopardy-bar-league-trivia-night-at-starbar-2027-01-07-c4df75", canonical: "official-jeopardy-bar-league-trivia-night-at-starbar-2027-01-06-545f91" },
  { alias: "origami-brewing-tour-and-tasting-saturday-2027-01-03-218cc5", canonical: "origami-brewing-tour-and-tasting-2027-01-02-f192e1" },
  { alias: "lounge-trivia-at-music-box-lounge-2027-01-01-688f4f", canonical: "lounge-trivia-at-music-box-lounge-2026-12-31-4245d8" },
] as const;

// PostgREST's exact slug IN list: use before any public list limit so a
// duplicate cannot hide a different event. Do not use title/date fuzzy matching.
export const publicEventDuplicateSlugFilter =
  "(" + publicEventRedirects.map(({ alias }) => alias).join(",") + ")";
