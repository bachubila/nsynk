import { collections, objects } from "friendly-words";

export function generateSlug() {
  const a = collections[cryptoRandom(collections.length)];
  const b = objects[cryptoRandom(objects.length)];
  return `${a}-${b}`;
}

function cryptoRandom(max: number) {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % max;
}
