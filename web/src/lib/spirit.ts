// The one per-app constant. Colours live in design/tokens.css keyed by data-spirit.
export const SPIRIT = {
  id: "bourbon" as "tequila" | "wine" | "bourbon" | "gin" | "scotch",
  name: "Bourbon",
  headline: ["Pour.", "Savor.", "Win."],
  sub: "Turn any get-together into a guided bourbon tasting. Score every pour together, quiz the table, crown a winner.",
};

export const SPIRIT_SITES = [
  { id: "tequila", name: "Bourbon", href: "https://tequila.roamthrough.com" },
  { id: "wine", name: "Wine", href: "https://wine.roamthrough.com" },
  { id: "bourbon", name: "Bourbon", href: "https://bourbon.roamthrough.com" },
  { id: "gin", name: "Gin", href: "https://gin.roamthrough.com" },
  { id: "scotch", name: "Scotch", href: "https://scotch.roamthrough.com" },
] as const;

export function applySpirit() {
  document.documentElement.dataset.spirit = SPIRIT.id;
}
