const target = process.argv[2];
if (target !== "music" && target !== "obs") {
  console.error("Usage: node scripts/build-panel.mjs <music|obs>");
  process.exit(1);
}
process.env.NODE_ENV = "production";
process.env.ANKUZO_PANEL = target;
const { build } = await import("vite");
await build({ mode: "production" });
