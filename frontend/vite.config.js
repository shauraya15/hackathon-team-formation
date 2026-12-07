import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "legacy-page-routes",
      configureServer(server) {
        const aliases = {
          "/pages/index.html": "/",
          "/pages/organizer-login.html": "/organizer/login",
          "/pages/organizer-signup.html": "/organizer/signup",
          "/pages/participant-login.html": "/participant/login",
          "/pages/participant-signup.html": "/participant/signup",
          "/pages/organizer-dashboard.html": "/organizer/dashboard",
          "/pages/participant-dashboard.html": "/participant/dashboard",
          "/pages/create-hackathon.html": "/organizer/hackathons/new",
          "/pages/organizer-tool.html": "/organizer/formation"
        };
        server.middlewares.use((request, response, next) => {
          if (!request.url) return next();
          const [pathname, query] = request.url.split("?");
          if (aliases[pathname]) request.url = `${aliases[pathname]}${query ? `?${query}` : ""}`;
          next();
        });
      }
    }
  ],
  server: {
    proxy: {
      "/api": "http://localhost:3000"
    }
  }
});
