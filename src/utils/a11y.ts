import { Comment } from "../types/comment";
import { Story } from "../types/story";

export function plural(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}

export function storyLabel(story: Story, rank?: number): string {
  const prefix = rank ? `Story ${rank}: ` : "";
  return `${prefix}${story.title}, ${plural(story.points, "point")}, ${plural(
    story.comments,
    "comment",
  )}, from ${story.domain}`;
}

export function bookmarkLabel(saved: boolean): string {
  return saved ? "Remove from saved" : "Save story";
}

export function tabLabel(
  label: string,
  index: number,
  count: number,
  badge = 0,
): string {
  const saved =
    badge > 0 ? `, ${plural(badge, "saved story", "saved stories")}` : "";
  return `${label}, tab ${index + 1} of ${count}${saved}`;
}

export function commentLabel(comment: Comment): string {
  const replies =
    comment.replies > 0
      ? `, ${plural(comment.replies, "reply", "replies")}`
      : "";
  return `${comment.author}${replies}: ${comment.text}`;
}
