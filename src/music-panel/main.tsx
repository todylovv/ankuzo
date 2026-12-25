/* oxlint-disable react/only-export-components -- entry file mounts one root */
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./panel.css";
import "./extra.css";
import { createMusicController } from "./controller";
import { MusicPanel } from "./MusicPanel";

function App() {
  const [controller] = useState(() => createMusicController());
  useEffect(() => {
    controller.start();
    return () => controller.dispose();
  }, [controller]);
  return <MusicPanel controller={controller} />;
}

if (window.top === window && !new URLSearchParams(location.search).has("workspace")) {
  location.replace("/obs/#music");
} else {
  createRoot(document.getElementById("root")!).render(<App />);
}
