export interface GuestCheckIn {
  id: string;
  mood: 1 | 2 | 3 | 4 | 5;
  sleepHours: number | null;
  note: string;
  createdAt: string;
}

export interface GuestData {
  checkIns: GuestCheckIn[];
}

export interface GuestStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  readonly length: number;
  key(index: number): string | null;
}

const GUEST_DATA_KEY = "mindbridge:guest-data:v1";
const MINDBRIDGE_STORAGE_PREFIX = "mindbridge:";
const EMPTY_GUEST_DATA: GuestData = { checkIns: [] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isGuestCheckIn(value: unknown): value is GuestCheckIn {
  if (!isRecord(value)) return false;

  const mood = value["mood"];
  const sleepHours = value["sleepHours"];
  const createdAt = value["createdAt"];

  return (
    typeof value["id"] === "string" &&
    value["id"].length > 0 &&
    typeof mood === "number" &&
    Number.isInteger(mood) &&
    mood >= 1 &&
    mood <= 5 &&
    (sleepHours === null ||
      (typeof sleepHours === "number" && Number.isFinite(sleepHours) && sleepHours >= 0 && sleepHours <= 24)) &&
    typeof value["note"] === "string" &&
    typeof createdAt === "string" &&
    Number.isFinite(Date.parse(createdAt))
  );
}

export function readGuestData(storage: Pick<GuestStorage, "getItem">): GuestData {
  try {
    const stored = storage.getItem(GUEST_DATA_KEY);
    if (!stored) return { ...EMPTY_GUEST_DATA };

    const parsed: unknown = JSON.parse(stored);
    if (!isRecord(parsed) || !Array.isArray(parsed["checkIns"])) {
      return { ...EMPTY_GUEST_DATA };
    }

    return { checkIns: parsed["checkIns"].filter(isGuestCheckIn) };
  } catch {
    return { ...EMPTY_GUEST_DATA };
  }
}

export function saveGuestCheckIn(storage: GuestStorage, entry: GuestCheckIn): GuestData {
  const nextData = { checkIns: [entry, ...readGuestData(storage).checkIns] };
  storage.setItem(GUEST_DATA_KEY, JSON.stringify(nextData));
  return nextData;
}

export function clearMindBridgeData(storage: GuestStorage): number {
  let removed = 0;
  for (let index = storage.length - 1; index >= 0; index -= 1) {
    const key = storage.key(index);
    if (key?.startsWith(MINDBRIDGE_STORAGE_PREFIX)) {
      storage.removeItem(key);
      removed += 1;
    }
  }
  return removed;
}
