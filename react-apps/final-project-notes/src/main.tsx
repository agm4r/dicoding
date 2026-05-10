import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Notes from "./Notes";

const root = createRoot(document.getElementById("root")!);

root.render(
  <StrictMode>
    <Notes />
  </StrictMode>
);
