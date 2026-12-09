import type { Config } from "prettier";

export default {
  plugins: ["prettier-plugin-astro"],
  overrides: [
    {
      files: "*.json",
      options: { trailingComma: "none" },
    },
  ],
} satisfies Config;
