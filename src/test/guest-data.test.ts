import { describe, expect, it } from "vitest";

import {
  clearMindBridgeData,
  readGuestData,
  saveGuestCheckIn,
  type GuestStorage,
} from "@/lib/guest-data";

function createMemoryStorage(): GuestStorage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
    removeItem(key) {
      values.delete(key);
    },
    key(index) {
      return [...values.keys()][index] ?? null;
    },
  };
}

const entry = {
  id: "checkin-1",
  mood: 4 as const,
  sleepHours: 7.5,
  note: "A quiet walk helped.",
  createdAt: "2026-12-20T07:00:00.000Z",
};

describe("browser-only guest check-ins", () => {
  it("keeps a saved check-in available after the page reads storage again", () => {
    const storage = createMemoryStorage();

    saveGuestCheckIn(storage, entry);

    expect(readGuestData(storage).checkIns).toEqual([entry]);
  });

  it("clears MindBridge data without removing other browser data", () => {
    const storage = createMemoryStorage();
    storage.setItem("mindbridge:guest-data:v1", JSON.stringify({ checkIns: [entry] }));
    storage.setItem("mindbridge:theme:v1", "dark");
    storage.setItem("another-app:setting", "keep");

    const removed = clearMindBridgeData(storage);

    expect(removed).toBe(2);
    expect(readGuestData(storage).checkIns).toEqual([]);
    expect(storage.getItem("another-app:setting")).toBe("keep");
  });
});
