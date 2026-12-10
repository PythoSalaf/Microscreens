import { Story } from "../types/story";

export const SCHEME = "microscreens";
export const WEB_BASE = "https://pythosalaf.github.io/Microscreens";

// Accepts a full link (microscreens://story/42), a path (/story/42) or story/42
export function parseStoryId(input: string): string | null {
  const match = input.match(/(?:^|[/:])story\/(\d{1,12})(?:[/?#]|$)/);
  return match ? match[1] : null;
}

export function buildStoryLink(id: string): string {
  return `${SCHEME}://story/${id}`;
}

// The link people actually share: a small web page that opens the app or offers the download
export function buildShareUrl(id: string): string {
  return `${WEB_BASE}/open.html?id=${id}`;
}

export function buildShareMessage(story: Pick<Story, "id" | "title">): string {
  return `${story.title}\nRead it in Microscreens: ${buildShareUrl(story.id)}`;
}
