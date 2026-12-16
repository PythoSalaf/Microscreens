// import { Href, useRouter } from "expo-router";
// import { createNavGuard } from "../utils/navGuard";

// // One guard for the whole app, so a fast double-tap on anything navigates once
// const canNavigate = createNavGuard(600);

// export function useGuardedRouter() {
//   const router = useRouter();

//   return {
//     push: (href: Href) => {
//       if (canNavigate()) router.push(href);
//     },
//     replace: (href: Href) => {
//       if (canNavigate()) router.replace(href);
//     },
//     back: () => {
//       if (canNavigate()) router.back();
//     },
//     canGoBack: () => router.canGoBack(),
//   };
// }

import { Href, useFocusEffect, useNavigation, useRouter } from "expo-router";
import { useCallback } from "react";

// Screens that have already started a navigation
const lockedScreens = new WeakSet<object>();

export function useGuardedRouter() {
  const router = useRouter();
  const navigation = useNavigation();

  // Unlock when the user comes back to this screen
  useFocusEffect(
    useCallback(() => {
      lockedScreens.delete(navigation);
    }, [navigation]),
  );

  const guard = (action: () => void) => {
    if (lockedScreens.has(navigation)) return;
    lockedScreens.add(navigation);
    action();
  };

  return {
    push: (href: Href) => guard(() => router.push(href)),
    replace: (href: Href) => guard(() => router.replace(href)),
    back: () => guard(() => router.back()),
    canGoBack: () => router.canGoBack(),
  };
}
