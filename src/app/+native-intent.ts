import { useAuth } from "../store/useAuth";
import { usePendingLink } from "../store/usePendingLink";
import { parseStoryId } from "../utils/links";

export function redirectSystemPath({
  path,
}: {
  path: string;
  initial: boolean;
}) {
  const id = parseStoryId(path);
  if (!id) return path;

  // App is running and signed in: go straight to the story
  const { hydrated, token } = useAuth.getState();
  if (hydrated && token) return path;

  // Signed out, or the session hasn't loaded yet: remember the story and let the normal flow run
  usePendingLink.getState().setStory(id);
  return "/";
}
