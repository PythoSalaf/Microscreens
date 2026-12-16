import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Story } from "../types/story";

type SavedState = {
  saved: Story[]; // the signed-in person's list, which is what the screens read
  owner: string | null; // whose list `saved` currently is
  byUser: Record<string, Story[]>; // everyone else's lists, kept for their next sign-in
  toggle: (story: Story) => void;
  remove: (id: string) => void;
  switchUser: (userId: string | null) => void;
};

export const useSaved = create<SavedState>()(
  persist(
    (set, get) => ({
      saved: [],
      owner: null,
      byUser: {},
      toggle: (story) => {
        const exists = get().saved.some((s) => s.id === story.id);
        set({
          saved: exists
            ? get().saved.filter((s) => s.id !== story.id)
            : [story, ...get().saved],
        });
      },
      remove: (id) => set({ saved: get().saved.filter((s) => s.id !== id) }),
      switchUser: (userId) => {
        const { owner, saved, byUser } = get();
        if (owner === userId) return;

        // Bookmarks saved before accounts were separated go to the first person who signs in
        if (owner === null && userId && saved.length > 0) {
          set({ owner: userId });
          return;
        }

        const stash = owner ? { ...byUser, [owner]: saved } : byUser;
        set({
          owner: userId,
          saved: userId ? (stash[userId] ?? []) : [],
          byUser: stash,
        });
      },
    }),
    {
      name: "saved-stories",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
