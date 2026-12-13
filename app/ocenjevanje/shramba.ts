// Preprosta shramba ocen v localStorage, uporabljena prek useSyncExternalStore.

export type Igralec = {
  id: string;
  ime: string;
  letnik: string;
  pozicija: string; // slug pozicije
};

export type Ocena = {
  ocene: Record<string, number>; // kriterij -> 1..5
  opomba: string;
  datum: string;
};

export type Stanje = {
  igralci: Igralec[];
  ocene: Record<string, Ocena>; // ključ: igralecId|sezona|tocka
};

const KLJUC = "sca-ocenjevanje-v1";
const PRAZNO: Stanje = { igralci: [], ocene: {} };

let zadnjiRaw: string | null = null;
let zadnjeStanje: Stanje = PRAZNO;
const poslusalci = new Set<() => void>();

function preberi(): Stanje {
  const raw = localStorage.getItem(KLJUC);
  if (raw === zadnjiRaw) return zadnjeStanje;
  zadnjiRaw = raw;
  try {
    const s = raw ? (JSON.parse(raw) as Stanje) : PRAZNO;
    zadnjeStanje = { igralci: s.igralci ?? [], ocene: s.ocene ?? {} };
  } catch {
    zadnjeStanje = PRAZNO;
  }
  return zadnjeStanje;
}

export function subscribe(cb: () => void) {
  poslusalci.add(cb);
  const naStorage = (e: StorageEvent) => {
    if (e.key === KLJUC) cb();
  };
  window.addEventListener("storage", naStorage);
  return () => {
    poslusalci.delete(cb);
    window.removeEventListener("storage", naStorage);
  };
}

export const getSnapshot = () => preberi();
export const getServerSnapshot = () => PRAZNO;

export function shrani(fn: (s: Stanje) => Stanje) {
  const novo = fn(preberi());
  localStorage.setItem(KLJUC, JSON.stringify(novo));
  poslusalci.forEach((cb) => cb());
}

export function zamenjaj(stanje: Stanje) {
  shrani(() => ({ igralci: stanje.igralci ?? [], ocene: stanje.ocene ?? {} }));
}

export const kljucOcene = (igralecId: string, sezona: string, tocka: string) =>
  `${igralecId}|${sezona}|${tocka}`;

export function povprecje(o?: Ocena) {
  if (!o) return null;
  const v = Object.values(o.ocene);
  if (!v.length) return null;
  return v.reduce((a, b) => a + b, 0) / v.length;
}
