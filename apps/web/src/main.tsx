import React from "react";
import ReactDOM from "react-dom/client";
// Website typography follows the pitch deck: Helvetica Neue Light/Medium, with Inter as the fallback.
// (The app keeps Objective/Outfit.) Outfit is still loaded for the Self wordmark.
import "@fontsource/inter/300.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/300-italic.css";
import "@fontsource/outfit/700.css";
import "@knowself/ui/tokens.css";
import "./index.css";
import { App } from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
