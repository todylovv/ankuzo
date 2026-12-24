import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const base = (() => {
  const raw = (process.env.VITE_BASE || "/").trim() || "/";
  if (/^https?:\/\//.test(raw)) return raw.endsWith("/") ? raw : `${raw}/`;
  const rooted = raw.startsWith("/") ? raw : `/${raw}`;
  return rooted.endsWith("/") ? rooted : `${rooted}/`;
})();

function precompressDist() {
  const extensions = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".txt", ".webmanifest"]);
  const distDir = path.join(rootDir, "dist");
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const file = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(file) : [file];
    });
  for (const file of walk(distDir)) {
    const rel = path.relative(distDir, file).replaceAll("\\", "/");
    // /data/*.json is bind-mounted at runtime; a bundled .gz sidecar would
    // shadow fresh snapshots for gzip clients because nginx gzip_static prefers it.
    if (rel.startsWith("data/")) continue;
    if (!extensions.has(path.extname(file))) continue;
    const source = fs.readFileSync(file);
    if (source.length < 512) continue;
    fs.writeFileSync(`${file}.gz`, gzipSync(source, { level: 9 }));
  }
}

function pruneUnusedPublicAssets(keepPrototypeAssets = false): Plugin {
  // Masters, old revisions, legacy pages/prototypes and server-side leftovers
  // stay in Git, but must not ship inside the image or Pages artifact.
  const unused = [
    "images",
    "models",
    "fonts",
    "server-backup",
    "art/prata-regular.ttf",
    "art/card-back.png",
    "art/character.png",
    "art/ankuzo-head-master.png",
    "art/card-back-display-v1.webp",
    "art/character-display-v1.webp",
    "art/intro-portrait.json",
    "art/onest-latin-ext.woff2",
    "art/delta.jpg",
    "art/arena.jpg",
    "art/outlast.jpg",
    "art/cs2.jpg",
    "art/icarus.jpg",
    "favicon-head-256.png",
  ];
  const prototypeAssets = new Set(["art/card-back.png", "art/cs2.jpg"]);
  return {
    name: "prune-unused-public-assets",
    apply: "build",
    closeBundle() {
      for (const rel of unused) {
        if (keepPrototypeAssets && prototypeAssets.has(rel)) continue;
        fs.rmSync(path.join(rootDir, "dist", rel), { recursive: true, force: true });
      }
      precompressDist();
    },
  };
}

export default defineConfig(({ mode }) => {
  const buildPrototypes = mode === "prototypes";
  const input: Record<string, string> = {
    main: path.join(rootDir, "index.html"),
  };
  if (buildPrototypes) {
    input.thread = path.join(rootDir, "prototypes/thread/index.html");
    input["liquid-glass-music"] = path.join(rootDir, "prototypes/liquid-glass-music/index.html");
  }
  return {
    base,
    plugins: [react(), tailwindcss(), pruneUnusedPublicAssets(buildPrototypes)],
    resolve: {
      alias: {
        "@": path.join(rootDir, "src"),
      },
    },
    build: {
      rolldownOptions: { input },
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
  };
});
