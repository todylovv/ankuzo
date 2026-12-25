import { createRoot } from "react-dom/client";
import "./panel.css";
import { StudioPanel } from "./StudioPanel";

const params = new URLSearchParams(location.search);
if (params.get("scene") === "follow") {
  location.replace(new URL("follow-control.html", new URL(".", location.href)).href);
} else {
  createRoot(document.getElementById("root")!).render(<StudioPanel />);
}
