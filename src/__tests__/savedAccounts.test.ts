jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

import { useSaved } from "../store/useSaved";
import { Story } from "../types/story";

const story = (id: string): Story => ({
  id,
  title: `Story ${id}`,
  url: `https://example.com/${id}`,
  domain: "example.com",
  author: "ada",
  points: 10,
  comments: 2,
});

const ids = () => useSaved.getState().saved.map((s) => s.id);

beforeEach(() => {
  useSaved.setState({ saved: [], owner: null, byUser: {} });
});

describe("bookmarks per account", () => {
  it("keeps each person's bookmarks separate", () => {
    useSaved.getState().switchUser("ada@example.com");
    useSaved.getState().toggle(story("a"));

    useSaved.getState().switchUser(null);
    expect(ids()).toEqual([]);

    useSaved.getState().switchUser("bob@example.com");
    expect(ids()).toEqual([]);
    useSaved.getState().toggle(story("b"));

    useSaved.getState().switchUser("ada@example.com");
    expect(ids()).toEqual(["a"]);

    useSaved.getState().switchUser("bob@example.com");
    expect(ids()).toEqual(["b"]);
  });

  it("gives older bookmarks to the first person who signs in", () => {
    useSaved.setState({ saved: [story("old")], owner: null });
    useSaved.getState().switchUser("ada@example.com");
    expect(ids()).toEqual(["old"]);
    expect(useSaved.getState().owner).toBe("ada@example.com");
  });

  it("does nothing when the same person is already active", () => {
    useSaved.getState().switchUser("ada@example.com");
    useSaved.getState().toggle(story("a"));
    useSaved.getState().switchUser("ada@example.com");
    expect(ids()).toEqual(["a"]);
  });

  it("empties the visible list on sign-out but keeps it for next time", () => {
    useSaved.getState().switchUser("ada@example.com");
    useSaved.getState().toggle(story("a"));
    useSaved.getState().switchUser(null);
    expect(ids()).toEqual([]);
    expect(useSaved.getState().byUser["ada@example.com"]).toHaveLength(1);
  });
});
