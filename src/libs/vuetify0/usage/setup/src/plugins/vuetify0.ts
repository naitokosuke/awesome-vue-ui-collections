import { createThemePlugin } from "@vuetify/v0";
import type { App } from "vue";

export default function vuetify0(app: App) {
  app.use(
    createThemePlugin({
      default: "light",
      themes: {
        light: {
          dark: false,
          colors: {
            "primary": "#3b82f6",
            "surface": "#ffffff",
            "on-primary": "#ffffff",
            "on-surface": "#212121",
          },
        },
      },
    }),
  );
}
