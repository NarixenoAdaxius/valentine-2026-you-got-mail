import { nanoid } from "nanoid";

const adjectives = [
  "sweet",
  "cute",
  "lovely",
  "pink",
  "cozy",
  "happy",
  "soft",
  "dear",
  "warm",
  "tiny",
  "sunny",
  "rosy",
  "fuzzy",
  "gentle",
  "sparkly",
];

const nouns = [
  "heart",
  "letter",
  "rose",
  "bear",
  "bunny",
  "flower",
  "candy",
  "star",
  "cloud",
  "petal",
  "moon",
  "kitten",
  "puppy",
  "cookie",
  "charm",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate a readable slug like "sweet-heart-a3kx"
 */
export function generateSlug(): string {
  const adj = pick(adjectives);
  const noun = pick(nouns);
  const id = nanoid(4);
  return `${adj}-${noun}-${id}`;
}
