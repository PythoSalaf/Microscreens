import type { PersistedClient } from "@tanstack/react-query-persist-client";

// Only these query types are worth keeping offline
export const PERSISTED_KEYS = ["stories", "comments"];
export const MAX_PERSISTED_PAGES = 2;

type PersistableQuery = {
  queryKey: readonly unknown[];
  state: { status: string };
};

export function shouldPersist(query: PersistableQuery): boolean {
  return (
    query.state.status === "success" &&
    PERSISTED_KEYS.includes(String(query.queryKey[0]))
  );
}

type InfiniteData = { pages?: unknown[]; pageParams?: unknown[] };

// A long scrolled feed is cut down to its first pages before saving
export function trimClient(client: PersistedClient): PersistedClient {
  return {
    ...client,
    clientState: {
      ...client.clientState,
      queries: client.clientState.queries.map((q) => {
        const data = q.state.data as InfiniteData | undefined;
        if (!data?.pages || data.pages.length <= MAX_PERSISTED_PAGES) return q;
        return {
          ...q,
          state: {
            ...q.state,
            data: {
              ...data,
              pages: data.pages.slice(0, MAX_PERSISTED_PAGES),
              pageParams: data.pageParams?.slice(0, MAX_PERSISTED_PAGES),
            },
          },
        };
      }),
    },
  };
}
