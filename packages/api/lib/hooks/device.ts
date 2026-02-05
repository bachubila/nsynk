import { openDB, getFromDB, putToDB, getFromLS, putToLS } from "./db";

export type NSynkDevice = {
  deviceId: string;
  publicKey: string;
  privateKey: string;
};

/**
 * Creates a new NSYNK device identity.
 * - Generates an ECDSA P-256 keypair
 * - Hashes the public key
 * - Uses the hash as deviceId
 */
export async function createDeviceId(): Promise<NSynkDevice> {
  const keypair = await crypto.subtle.generateKey(
    {
      name: "ECDSA",
      namedCurve: "P-256",
    },
    true,
    ["sign", "verify"],
  );

  const publicKeyRaw = await crypto.subtle.exportKey("raw", keypair.publicKey);
  const privateKeyJwk = await crypto.subtle.exportKey(
    "jwk",
    keypair.privateKey,
  );
  const publicKeyJwk = await crypto.subtle.exportKey("jwk", keypair.publicKey);

  const hash = await crypto.subtle.digest("SHA-256", publicKeyRaw);

  return {
    deviceId: toHex(hash),
    publicKey: JSON.stringify(publicKeyJwk),
    privateKey: JSON.stringify(privateKeyJwk),
  };
}

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function getOrCreateDeviceId(): Promise<NSynkDevice> {
  if (typeof window === "undefined") {
    throw new Error("Must be run in browser");
  }

  // Try IndexedDB first
  if ("indexedDB" in window) {
    try {
      const db = await openDB();
      const existing = await getFromDB(db);
      if (existing) return existing;

      const created = await createDeviceId();
      await putToDB(db, created);
      return created;
    } catch {
      // fall through to localStorage
    }
  }

  // Fallback to localStorage
  const existing = getFromLS();
  if (existing) return existing;

  const created = await createDeviceId();
  putToLS(created);
  return created;
}
