import type { PersistedClient } from "@tanstack/react-query-persist-client";
import {
  MAX_PERSISTED_PAGES,
  shouldPersist,
  trimClient,
} from "../lib/persistFilter";

const query = (key: string, status = "success") => ({
  queryKey: [key, {}],
  state: { status },
});

describe("shouldPersist", () => {
  it("saves the feed", () => {
    expect(shouldPersist(query("stories"))).toBe(true);
  });

  it("saves comments", () => {
    expect(shouldPersist(query("comments"))).toBe(true);
  });

  it("skips single-story lookups", () => {
    expect(shouldPersist(query("story"))).toBe(false);
  });

  it("skips unfinished or failed queries", () => {
    expect(shouldPersist(query("stories", "pending"))).toBe(false);
    expect(shouldPersist(query("stories", "error"))).toBe(false);
  });
});

function clientWith(data: unknown): PersistedClient {
  return {
    timestamp: 1,
    buster: "v2",
    clientState: {
      mutations: [],
      queries: [{ queryKey: ["stories"], queryHash: "h", state: { data } }],
    },
  } as unknown as PersistedClient;
}

function feed(pages: number) {
  return {
    pages: Array.from({ length: pages }, (_, i) => ({ page: i })),
    pageParams: Array.from({ length: pages }, (_, i) => i),
  };
}

describe("trimClient", () => {
  it("keeps only the first pages of a long feed", () => {
    const out = trimClient(clientWith(feed(5)));
    const data = out.clientState.queries[0].state.data as {
      pages: unknown[];
      pageParams: unknown[];
    };
    expect(data.pages).toHaveLength(MAX_PERSISTED_PAGES);
    expect(data.pageParams).toHaveLength(MAX_PERSISTED_PAGES);
  });

  it("leaves a short feed alone", () => {
    const out = trimClient(clientWith(feed(1)));
    const data = out.clientState.queries[0].state.data as { pages: unknown[] };
    expect(data.pages).toHaveLength(1);
  });

  it("leaves queries without pages alone", () => {
    const comments = [{ id: "1" }];
    const out = trimClient(clientWith(comments));
    expect(out.clientState.queries[0].state.data).toEqual(comments);
  });
});
