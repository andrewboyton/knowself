/**
 * Privacy Guard PIN (PIN_enter_template).
 * A device-level lock: the PIN is never sent to the server. We store a salted
 * SHA-256 hash in localStorage, keyed by user id. Three wrong attempts sign the user out.
 * Decision pending with Drew: keep this, replace with re-authentication, or drop it.
 */
const key = (userId: string) => `self.pin.${userId}`;
const UNLOCK_KEY = "self.pin.unlocked";

async function hash(pin: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function read(userId: string): { salt: string; hash: string } | null {
  try {
    const raw = localStorage.getItem(key(userId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function hasPin(userId: string) {
  return read(userId) !== null;
}

export async function setPin(userId: string, pin: string) {
  const salt = crypto.getRandomValues(new Uint32Array(4)).join("-");
  try {
    localStorage.setItem(key(userId), JSON.stringify({ salt, hash: await hash(pin, salt) }));
    sessionStorage.setItem(UNLOCK_KEY, userId);
  } catch {
    /* storage unavailable: PIN not set */
  }
}

export function clearPin(userId: string) {
  try {
    localStorage.removeItem(key(userId));
  } catch {
    /* ignore */
  }
}

export async function checkPin(userId: string, pin: string) {
  const stored = read(userId);
  if (!stored) return true;
  const ok = (await hash(pin, stored.salt)) === stored.hash;
  if (ok) {
    try {
      sessionStorage.setItem(UNLOCK_KEY, userId);
    } catch {
      /* ignore */
    }
  }
  return ok;
}

/** Unlocked for this browser tab session. */
export function isUnlocked(userId: string) {
  try {
    return sessionStorage.getItem(UNLOCK_KEY) === userId;
  } catch {
    return true;
  }
}

export function lock() {
  try {
    sessionStorage.removeItem(UNLOCK_KEY);
  } catch {
    /* ignore */
  }
}
