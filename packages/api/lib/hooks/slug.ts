import { collections, objects } from "friendly-words";

export function generateSlug() {
  const a = collections[cryptoRandom(collections.length)];
  const b = objects[cryptoRandom(objects.length)];
  return `${a}-${b}`;
}


function cryptoRandom(max: number) {
  if (max <= 0) {
    throw new Error("cryptoRandom max must be > 0");
  }

  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);

  const value = buf[0];
  if (value === undefined) {
    throw new Error("Failed to generate random value");
  }

  return value % max;
}
