import {
  bookmarkLabel,
  commentLabel,
  plural,
  storyLabel,
  tabLabel,
} from "../utils/a11y";

const story = {
  id: "1",
  title: "Hello World",
  url: "https://example.com/a",
  domain: "example.com",
  author: "ada",
  points: 120,
  comments: 45,
};

describe("plural", () => {
  it("uses the singular for one", () => {
    expect(plural(1, "point")).toBe("1 point");
  });

  it("uses the plural otherwise", () => {
    expect(plural(0, "point")).toBe("0 points");
    expect(plural(2, "point")).toBe("2 points");
  });

  it("supports irregular plurals", () => {
    expect(plural(2, "reply", "replies")).toBe("2 replies");
  });
});

describe("storyLabel", () => {
  it("reads the rank, title, points, comments and source", () => {
    expect(storyLabel(story, 3)).toBe(
      "Story 3: Hello World, 120 points, 45 comments, from example.com",
    );
  });

  it("leaves out the rank when there isn't one", () => {
    expect(storyLabel(story)).toBe(
      "Hello World, 120 points, 45 comments, from example.com",
    );
  });

  it("uses singular counts", () => {
    expect(storyLabel({ ...story, points: 1, comments: 1 })).toBe(
      "Hello World, 1 point, 1 comment, from example.com",
    );
  });
});

describe("bookmarkLabel", () => {
  it("describes the action, not the state", () => {
    expect(bookmarkLabel(false)).toBe("Save story");
    expect(bookmarkLabel(true)).toBe("Remove from saved");
  });
});

describe("tabLabel", () => {
  it("announces position", () => {
    expect(tabLabel("Feed", 0, 3)).toBe("Feed, tab 1 of 3");
  });

  it("includes the saved count", () => {
    expect(tabLabel("Saved", 1, 3, 1)).toBe("Saved, tab 2 of 3, 1 saved story");
    expect(tabLabel("Saved", 1, 3, 2)).toBe(
      "Saved, tab 2 of 3, 2 saved stories",
    );
  });
});

describe("commentLabel", () => {
  it("reads author and text", () => {
    expect(
      commentLabel({ id: "1", author: "ada", text: "Nice post", replies: 0 }),
    ).toBe("ada: Nice post");
  });

  it("includes replies when there are some", () => {
    expect(
      commentLabel({ id: "1", author: "ada", text: "Nice post", replies: 2 }),
    ).toBe("ada, 2 replies: Nice post");
  });
});
