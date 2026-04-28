import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const WEB_MIN_TOP = 67;
const NATIVE_TOP_EXTRA = 8;

/**
 * Returns the top padding to apply to a screen header so that content
 * sits below the device safe area on native and below the workspace
 * preview chrome on web.
 */
export function useTopInset() {
  const insets = useSafeAreaInsets();
  return Platform.OS === "web"
    ? Math.max(insets.top, WEB_MIN_TOP)
    : insets.top + NATIVE_TOP_EXTRA;
}
