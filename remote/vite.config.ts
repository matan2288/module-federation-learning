import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const origin = "http://localhost:5174";

export default defineConfig({
  base: origin,
  plugins: [
    react(),
    federation({
      name: "remote",
      filename: "remoteEntry.js",
      manifest: true,
      exposes: {
        "./HelloWorld": "./src/HelloWorld.tsx",
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },
    }),
  ],
  server: { port: 5174, strictPort: true, origin },
  build: { target: "chrome89" },
});
