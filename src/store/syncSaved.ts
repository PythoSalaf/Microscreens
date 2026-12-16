import { useAuth } from "./useAuth";
import { useSaved } from "./useSaved";

let started = false;

function apply() {
  // Wait until both stores have loaded from storage
  if (!useSaved.persist.hasHydrated() || !useAuth.getState().hydrated) return;
  const user = useAuth.getState().user;
  useSaved.getState().switchUser(user ? user.email.toLowerCase() : null);
}

// Keeps the bookmark list in step with whoever is signed in
export function startSavedSync() {
  if (started) return;
  started = true;
  useAuth.subscribe(apply);
  useSaved.persist.onFinishHydration(apply);
  apply();
}
