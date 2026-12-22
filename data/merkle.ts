/**
 * A real SHA-256 Merkle tree over the areas on the home page, cut to eight hex
 * digits. A parent is the hash of its children's hex digests joined together.
 * Precomputed to keep hashing out of the page; `npm test` recomputes it.
 */
export const leaves = [
  "Go & backend",
  "Distributed systems",
  "Software architecture",
  "Blockchain",
  "Cryptography",
  "Trusted execution",
  "Infrastructure",
  "Performance",
];

export const levels = [
  ["39f15039", "f54cac5b", "efba2265", "625da44e", "b584eec7", "ae3ff3e5", "ce0cff71", "442aded8"],
  ["2dbbb65a", "68ea8ccc", "9b0a2776", "69a1377f"],
  ["9f80557d", "a7f5e1c9"],
  ["8e756334"],
];
