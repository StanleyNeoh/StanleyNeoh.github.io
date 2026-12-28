import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function onClient() {
  return window.matchMedia(query).matches;
}

function onServer() {
  return false;
}

// Server HTML and the first hydration render must agree on the play/pause icon.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, onClient, onServer);
}
