"use client";

import { useSyncExternalStore } from "react";

// Tiny shared flag: has the intro loader finished? The hero waits for it so
// its entrance animation isn't hidden behind the loader.
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => done,
    () => false
  );
}
