import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./components/layout/layout.css";
import "./styles/components.css";
import App from "./App";
import "./components/homepage/hero.css";
import "./components/homepage/home.css";
import "./pages/About.css";
import "./pages/Admission.css";
import "./pages/Gallery.css"; 
import "./pages/Contact.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);