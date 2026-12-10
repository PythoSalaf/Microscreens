import { useQuery } from "@tanstack/react-query";
import { NOT_FOUND, fetchStory } from "../services/api";
import { Story } from "../types/story";

type Status = "loading" | "success" | "not-found" | "error";

export function useStory(id: string, initial: Story | null) {
  const query = useQuery({
    queryKey: ["story", id],
    queryFn: ({ signal }) => fetchStory(id, signal),
    initialData: initial ?? undefined,
    retry: (count, error) =>
      !(error instanceof Error && error.message === NOT_FOUND) && count < 2,
  });

  const notFound =
    query.isError &&
    query.error instanceof Error &&
    query.error.message === NOT_FOUND;

  const status: Status = query.data
    ? "success"
    : notFound
      ? "not-found"
      : query.isError && !query.isFetching
        ? "error"
        : "loading";

  return { story: query.data, status, retry: () => query.refetch() };
}
