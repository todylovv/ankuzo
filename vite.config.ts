import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(rootDir, "public");
const base = (() => {
  const raw = (process.env.VITE_BASE || "/").trim() || "/";
  if (/^https?:\/\//.test(raw)) return raw.endsWith("/") ? raw : `${raw}/`;
  const rooted = raw.startsWith("/") ? raw : `/${raw}`;
  return rooted.endsWith("/") ? rooted : `${rooted}/`;
})();

function existsInPublic(rel: string): boolean {
  return fs.existsSync(path.join(publicDir, rel));
}

function optionalAssetsPlugin(): Plugin {
  const virtualId = "virtual:optional-assets";

  const loadSource = () => {
    const games = ["cs2", "apex", "arena-breakout", "valorant", "helldivers-2"];
    const payload = {
      heroSky: existsInPublic("images/hero-sky.webp") || existsInPublic("images/hero-sky.jpg"),
      ankuzo: existsInPublic("models/ankuzo.glb"),
      twentyTwo: existsInPublic("models/22.glb"),
      portrait: existsInPublic("images/portrait.webp"),
      playground: existsInPublic("images/playground.webp"),
      games: Object.fromEntries(games.map((id) => [id, existsInPublic(`images/games/${id}.webp`)])),
    };

    return `export const optionalAssets = ${JSON.stringify(payload, null, 2)};`;
  };

  return {
    name: "optional-assets",
    resolveId(id) {
      if (id === virtualId) return id;
      return undefined;
    },
    load(id) {
      if (id === virtualId) return loadSource();
      return undefined;
    },
    configureServer(server) {
      const watchPaths = [
        path.join(publicDir, "images"),
        path.join(publicDir, "models"),
      ];
      for (const watchPath of watchPaths) {
        if (fs.existsSync(watchPath)) server.watcher.add(watchPath);
      }
    },
    handleHotUpdate({ file, server }) {
      if (!file.replaceAll("\\", "/").includes("/public/")) return;
      const mod = server.moduleGraph.getModuleById(virtualId);
      if (mod) void server.reloadModule(mod);
    },
  };
}

function pruneUnusedPublicAssets(): Plugin {
  // Masters, old revisions and page assets that are no longer referenced by the site.
  // They stay in the repository, but should not ship inside the Docker image or Pages artifact.
  const unused = [
    "art/card-back.png",
    "art/character.png",
    "art/ankuzo-head-master.png",
    "art/card-back-display-v1.webp",
    "art/character-display-v1.webp",
    "art/intro-portrait.json",
    "art/delta.jpg",
    "art/arena.jpg",
    "art/outlast.jpg",
    "art/cs2.jpg",
    "art/icarus.jpg",
    "favicon-head-256.png",
    "images/about",
    "images/faceit",
  ];
  return {
    name: "prune-unused-public-assets",
    apply: "build",
    closeBundle() {
      for (const rel of unused) {
        fs.rmSync(path.join(rootDir, "dist", rel), { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), optionalAssetsPlugin(), pruneUnusedPublicAssets()],
  resolve: {
    alias: {
      "@": path.join(rootDir, "src"),
    },
  },
  build: {
    rolldownOptions: {
      input: {
        main: path.join(rootDir, "index.html"),
        thread: path.join(rootDir, "prototypes/thread/index.html"),
        "liquid-glass-music": path.join(rootDir, "prototypes/liquid-glass-music/index.html"),
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
});
