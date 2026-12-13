const ADJECTIVES = ["Calm", "Bright", "Kind", "Brave", "Quiet", "Steady", "Gentle", "Clear", "Warm", "Bold"];
const ANIMALS = ["Heron", "Otter", "Robin", "Fox", "Hare", "Wren", "Badger", "Finch", "Swift", "Owl"];

/** An anonymous alias such as "Calm Heron 42". */
export function generateAlias() {
  const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
  return `${pick(ADJECTIVES)} ${pick(ANIMALS)} ${Math.floor(Math.random() * 90) + 10}`;
}
