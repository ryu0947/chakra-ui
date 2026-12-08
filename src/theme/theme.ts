import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    html: {
      bg: "#ccc",
      color: "#333",
      fontFamily: "Roboto, sans-serif",
    },
  },
});

export const system = createSystem(defaultConfig, config);
