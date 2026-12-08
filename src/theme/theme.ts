import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      bgColor: "gray.100",
      color: "gray.800",
    },
  },
});

export const theme = createSystem(defaultConfig, config);
