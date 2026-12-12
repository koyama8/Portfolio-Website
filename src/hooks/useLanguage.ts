import { useSyncExternalStore } from "react";

type Language = "pt" | "en";
const key = "portfolio-language";
let language: Language = "pt";
try { if (localStorage.getItem(key) === "en") language = "en"; } catch { /* Storage is optional. */ }
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function changeLanguage(value: Language) {
  language = value;
  try { localStorage.setItem(key, value); } catch { /* Keep the in-memory choice. */ }
  listeners.forEach(listener => listener());
}
export function useLanguage() {
  return useSyncExternalStore(subscribe, () => language);
}
