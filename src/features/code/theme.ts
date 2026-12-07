import { computed, reactive } from "vue";
import { readableOn } from "../../libs/color";
import { type Color, COLORS, DARK_COLORS } from "../../libs/types";
import { controls } from "../../shared/store";

/**
 * The style a headless library's usage is drawn in. Headless libraries ship no look: their usage
 * files style themselves from these CSS variables, which the page sets on the preview, so the
 * style controls restyle both libraries alike as they change.
 */
export const ACCENTS = [COLORS.blue, COLORS.violet, COLORS.green, COLORS.orange, COLORS.rose, COLORS.black] as const;
export const RADII = { none: "0px", sm: "4px", md: "8px", lg: "12px", full: "999px" } as const;
export const SPACES = { compact: "6px", regular: "8px", relaxed: "12px" } as const;

export const theme = reactive({
  accent: COLORS.blue as Color,
  radius: "md" as keyof typeof RADII,
  space: "regular" as keyof typeof SPACES,
});

/** The variables, as set on the preview (black reads as gray on a dark page, as on the compare page). */
export const themeVars = computed(() => {
  const accent = (controls.isDark && DARK_COLORS[theme.accent]) || theme.accent;
  return {
    "--accent": accent,
    "--accent-text": readableOn(accent),
    "--radius": RADII[theme.radius],
    "--space": SPACES[theme.space],
  };
});
