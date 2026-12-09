import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
const app = <App path={window.location.pathname} />;

// Production pages arrive already rendered (see scripts/prerender.mjs), so
// React only attaches to them. The dev server sends an empty page.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
