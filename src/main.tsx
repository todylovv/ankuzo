import { startIntro } from "./art/intro.js";
import { preloadSnapshots } from "./data/liveSnapshots";

const snapshotFiles = ["steam.json", "faceit.json", "discord.json", "psn.json", "yandex-music.json"];
preloadSnapshots(snapshotFiles);
startIntro();

const rootElement = document.getElementById("root")!;
const appPromise = import("./art/ArtApp.tsx");
let booted = false;

async function boot() {
  if (booted) return;
  booted = true;
  const [{ createElement, StrictMode }, { createRoot }, { default: App }] = await Promise.all([
    import("react"),
    import("react-dom/client"),
    appPromise,
  ]);
  createRoot(rootElement).render(createElement(StrictMode, null, createElement(App)));
}

// Let the inline intro paint first; React and the stage arrive while it is visible.
if (document.visibilityState === "visible") {
  requestAnimationFrame(() => setTimeout(() => void boot(), 0));
} else {
  setTimeout(() => void boot(), 0);
}
