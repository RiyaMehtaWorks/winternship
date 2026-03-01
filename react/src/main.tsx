import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CountProvider } from "./context/CountProvider.tsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CountProvider>
      <App />
    </CountProvider>
  </StrictMode>,
);
