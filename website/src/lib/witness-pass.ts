export const WITNESS_ACCOUNTS_KEY = "nexus-witness-accounts";
export const WITNESS_SESSION_KEY = "nexus-witness-session";
export const WITNESS_EVENT = "nexus-witness-change";

export type WitnessAccount = {
  callsign: string;
  name: string;
  salt: string;
  hash: string;
};

export type WitnessSession = {
  callsign: string;
  name: string;
};

function emitChange() {
  window.dispatchEvent(new Event(WITNESS_EVENT));
}

function readAccounts(): WitnessAccount[] {
  try {
    const raw = localStorage.getItem(WITNESS_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WitnessAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: WitnessAccount[]) {
  localStorage.setItem(WITNESS_ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function readWitnessSession(): WitnessSession | null {
  try {
    const raw = localStorage.getItem(WITNESS_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WitnessSession;
    if (!parsed?.callsign) return null;
    return { callsign: parsed.callsign, name: parsed.name || parsed.callsign };
  } catch {
    return null;
  }
}

function writeSession(session: WitnessSession | null) {
  if (session) localStorage.setItem(WITNESS_SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(WITNESS_SESSION_KEY);
  emitChange();
}

function randomSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function hashWitnessSecret(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function normalizeCallsign(value: string): string {
  return value.trim();
}

export async function registerWitness(input: {
  name: string;
  callsign: string;
  password: string;
}): Promise<{ ok: true; session: WitnessSession } | { ok: false; error: string }> {
  const name = input.name.trim();
  const callsign = normalizeCallsign(input.callsign);
  const password = input.password;
  if (name.length < 2) return { ok: false, error: "Enter the name this Witness Pass should carry." };
  if (callsign.length < 2) return { ok: false, error: "Choose a callsign of at least two characters." };
  if (password.length < 6) return { ok: false, error: "Use a password of at least six characters." };

  const accounts = readAccounts();
  if (accounts.some((account) => account.callsign.toLowerCase() === callsign.toLowerCase())) {
    return { ok: false, error: "That callsign already holds a Witness Pass on this device." };
  }

  const salt = randomSalt();
  const hash = await hashWitnessSecret(password, salt);
  accounts.push({ callsign, name, salt, hash });
  writeAccounts(accounts);
  const session = { callsign, name };
  writeSession(session);
  return { ok: true, session };
}

export async function loginWitness(input: {
  callsign: string;
  password: string;
}): Promise<{ ok: true; session: WitnessSession } | { ok: false; error: string }> {
  const callsign = normalizeCallsign(input.callsign);
  const accounts = readAccounts();
  const account = accounts.find((item) => item.callsign.toLowerCase() === callsign.toLowerCase());
  if (!account) {
    return { ok: false, error: "No Witness Pass for that callsign on this device yet. Register first." };
  }
  const hash = await hashWitnessSecret(input.password, account.salt);
  if (hash !== account.hash) {
    return { ok: false, error: "That callsign and password do not match a Witness Pass on this device." };
  }
  const session = { callsign: account.callsign, name: account.name };
  writeSession(session);
  return { ok: true, session };
}

export function signOutWitness() {
  writeSession(null);
}
