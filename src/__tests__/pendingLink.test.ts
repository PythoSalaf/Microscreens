import { usePendingLink } from "../store/usePendingLink";

beforeEach(() => {
  usePendingLink.setState({ storyId: null });
});

describe("usePendingLink", () => {
  it("starts empty", () => {
    expect(usePendingLink.getState().storyId).toBeNull();
  });

  it("remembers a story id", () => {
    usePendingLink.getState().setStory("8863");
    expect(usePendingLink.getState().storyId).toBe("8863");
  });

  it("hands the id over once and then clears it", () => {
    usePendingLink.getState().setStory("8863");
    expect(usePendingLink.getState().take()).toBe("8863");
    expect(usePendingLink.getState().take()).toBeNull();
  });

  it("keeps only the latest link", () => {
    usePendingLink.getState().setStory("1");
    usePendingLink.getState().setStory("2");
    expect(usePendingLink.getState().take()).toBe("2");
  });

  it("can be cleared", () => {
    usePendingLink.getState().setStory("8863");
    usePendingLink.getState().clear();
    expect(usePendingLink.getState().storyId).toBeNull();
  });
});
