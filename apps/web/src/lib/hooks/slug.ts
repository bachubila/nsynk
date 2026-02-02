import { collections, objects, teams, predicates } from "friendly-words";
export function generate_slug() {
  const words = collections.concat(objects).concat(teams).concat(predicates);
  const word1 = words[Math.floor(Math.random() * words.length)];
  const word2 = words[Math.floor(Math.random() * words.length)];
  return `${word1}-${word2}`;
}
