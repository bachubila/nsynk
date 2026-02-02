import { createDeviceId, type NSynkDevice } from "./device";

const DB_NAME = "nsynk";
const STORE = "identity";
const KEY = "device";
const LS_KEY = "nsynk.identity";

export function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);

    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE);
    };

    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}

export function getFromDB(db: IDBDatabase): Promise<NSynkDevice | null> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const req = store.get(KEY);

    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result ?? null);
  });
}

export function putToDB(db: IDBDatabase, value: NSynkDevice): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const req = store.put(value, KEY);

    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve();
  });
}
export function getFromLS(): NSynkDevice | null {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function putToLS(v: NSynkDevice) {
  localStorage.setItem(LS_KEY, JSON.stringify(v));
}
