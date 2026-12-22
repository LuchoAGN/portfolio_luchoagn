import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://luchoagn.com",
  // Conserva los espacios entre elementos en línea (Astro 7 los elimina por defecto).
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
