import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/app.css";
import App from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("Root element missing");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The build prerenders the page into #root, so the browser can paint it before
// any JavaScript runs. Hydrate that markup when it is there; render otherwise (dev).
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
