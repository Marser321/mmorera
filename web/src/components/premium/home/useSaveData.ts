"use client";

import { useSyncExternalStore } from "react";

function connection() {
  return (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
}

function subscribe(notify: () => void) {
  const current = connection();
  current?.addEventListener("change", notify);
  return () => current?.removeEventListener("change", notify);
}

export function useSaveData() {
  return useSyncExternalStore(subscribe, () => Boolean(connection()?.saveData), () => true);
}
