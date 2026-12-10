import { create } from "zustand";

type PendingLinkState = {
  storyId: string | null;
  setStory: (id: string) => void;
  clear: () => void;
  take: () => string | null;
};

export const usePendingLink = create<PendingLinkState>((set, get) => ({
  storyId: null,
  setStory: (storyId) => set({ storyId }),
  clear: () => set({ storyId: null }),
  take: () => {
    const id = get().storyId;
    if (id) set({ storyId: null });
    return id;
  },
}));
