import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      devOptions: { enabled: true },  // optional for dev SW
      registerType: "auto", // ok
      includeAssets: ["icons/192.png", "icons/512.png", "offline.html"],
      manifest: {
        id: "/", // ✅ add this line
        name: "Aniston Café (OLED)",
        short_name: "OLED Cafe",
        start_url: "/",
        display: "standalone",
        background_color: "#000000",
        theme_color: "#000000",
        icons: [
          { src: "icons/192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      workbox: {
        navigateFallback: "/offline.html",
        runtimeCaching: [
          // App shell and static assets (JS/CSS/images/fonts)
          {
            urlPattern: ({ request }) =>
              ["document", "script", "style", "image", "font"].includes(
                request.destination
              ),
            handler: "StaleWhileRevalidate",
            options: { cacheName: "assets" },
          },
          // Videos (cache-first so the OLED demo keeps playing offline)
          {
            urlPattern: /\.(?:mp4|webm|ogg)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "video-cache",
              expiration: { maxEntries: 8, maxAgeSeconds: 60 * 60 * 24 * 30 }, // 30 days
            },
          },
          // API calls to your local server
          {
            urlPattern: /^http:\/\/localhost:4000\/api\/.*$/i,
            handler: "NetworkFirst",
            options: { cacheName: "api-cache", networkTimeoutSeconds: 3 },
          },
        ],
      },
    }),
  ],
  server: { port: 5173 },
});
