import {
  buildShareMessage,
  buildShareUrl,
  buildStoryLink,
  parseStoryId,
} from "../utils/links";

describe("parseStoryId", () => {
  it("reads the id from a custom scheme link", () => {
    expect(parseStoryId("microscreens://story/8863")).toBe("8863");
  });

  it("reads the id from a path", () => {
    expect(parseStoryId("/story/8863")).toBe("8863");
    expect(parseStoryId("story/8863")).toBe("8863");
  });

  it("ignores query strings, fragments and extra segments", () => {
    expect(parseStoryId("microscreens://story/8863?ref=share")).toBe("8863");
    expect(parseStoryId("/story/8863#top")).toBe("8863");
    expect(parseStoryId("/story/8863/comments")).toBe("8863");
  });

  it("rejects non-numeric ids", () => {
    expect(parseStoryId("microscreens://story/abc")).toBeNull();
  });

  it("rejects other routes", () => {
    expect(parseStoryId("microscreens://settings")).toBeNull();
    expect(parseStoryId("/feed")).toBeNull();
  });

  it("does not match a longer path segment", () => {
    expect(parseStoryId("/mystory/8863")).toBeNull();
  });
});

describe("link builders", () => {
  it("builds a deep link that parses back to the same id", () => {
    expect(buildStoryLink("8863")).toBe("microscreens://story/8863");
    expect(parseStoryId(buildStoryLink("8863"))).toBe("8863");
  });

  it("builds the shareable web link", () => {
    expect(buildShareUrl("8863")).toBe(
      "https://pythosalaf.github.io/Microscreens/open.html?id=8863",
    );
  });

  it("builds the share message with the title and the link", () => {
    expect(buildShareMessage({ id: "8863", title: "Hello World" })).toBe(
      "Hello World\nRead it in Microscreens: https://pythosalaf.github.io/Microscreens/open.html?id=8863",
    );
  });
});
